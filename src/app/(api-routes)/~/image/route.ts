import { NextResponse, type NextRequest } from "next/server";
import { remoteImageHosts } from "@/config/images";

/** next/image's default widths. Anything else would let callers bust the cache. */
const WIDTHS = new Set([
  16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048,
  3840,
]);
/** The only app paths the proxy reads, so it can't be aimed at API routes. */
const LOCAL_PREFIXES = ["/assets/", "/_next/static/media/"];
const MAX_BYTES = 15 * 1024 * 1024;

const HEADERS = {
  "Cache-Control": "public, max-age=31536000, immutable",
  "X-Content-Type-Options": "nosniff",
  // An SVG opened directly must not run script on this origin.
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; sandbox",
  Vary: "Accept",
};

const reply = (message: string, status: number) =>
  new NextResponse(message, { status });

function resolveSource(src: string, origin: string): URL | null {
  try {
    if (src.startsWith("/")) {
      const url = new URL(src, origin);
      // Checked after parsing, which collapses "..", "//host" and "\".
      return url.origin === origin &&
        LOCAL_PREFIXES.some((p) => url.pathname.startsWith(p))
        ? url
        : null;
    }
    const url = new URL(src);
    const allowed = remoteImageHosts.some(
      (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
    );
    return url.protocol === "https:" && !url.port && allowed ? url : null;
  } catch {
    return null;
  }
}

/** Resize and re-encode an allowlisted image. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const src = searchParams.get("url");
  const width = Number(searchParams.get("w"));
  const quality = Number(searchParams.get("q") ?? 75);

  if (!src || !WIDTHS.has(width)) {
    return reply("Missing url or unsupported width", 400);
  }
  if (!Number.isInteger(quality) || quality < 1 || quality > 100) {
    return reply("Invalid quality", 400);
  }
  const source = resolveSource(src, origin);
  if (!source) return reply("Forbidden image source", 403);

  try {
    // Redirects could lead off the allowlist.
    const response = await fetch(source, { redirect: "error" });
    if (!response.ok) return reply("Failed to fetch image", response.status);

    const type = response.headers.get("content-type") ?? "";
    if (!type.startsWith("image/")) return reply("Not an image", 415);

    const input = Buffer.from(await response.arrayBuffer());
    if (input.byteLength > MAX_BYTES) return reply("Image too large", 413);

    const passThrough = () =>
      new NextResponse(new Uint8Array(input), {
        headers: { ...HEADERS, "Content-Type": type },
      });
    // Vectors and animations are already what we want to serve.
    if (type.includes("svg") || type.includes("gif")) return passThrough();
    if (!request.headers.get("accept")?.includes("image/webp")) {
      return passThrough();
    }

    const sharp = await import("sharp").then((m) => m.default, () => null);
    if (!sharp) return passThrough();

    // Low effort: WebP encoding time matters more here than the last few KB.
    const output = await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 2 })
      .toBuffer();

    return new NextResponse(new Uint8Array(output), {
      headers: { ...HEADERS, "Content-Type": "image/webp" },
    });
  } catch (error) {
    console.error("[ImageProxy]", error);
    return reply("Internal Server Error", 500);
  }
}
