import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Title, description, canonical, Open Graph and Twitter card from one input. */
export function pageMetadata({
  title,
  description,
  path,
  image = siteConfig.ogImage,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "video.tv_show";
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.name,
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
