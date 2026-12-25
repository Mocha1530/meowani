import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Anime Library",
  description:
    "Discover featured anime, trending now, popular this season, all-time favorites, and upcoming anime.",
  path: "/library",
  embed: "/library",
});

export default function LibraryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
