import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function pageIcons(embed?: string): Metadata["icons"] {
  const favicon = [{ url: "/favicon.ico", type: "image/x-icon" }];

  return {
    icon: favicon,
    shortcut: favicon,
    other: embed ? [
      { 
        rel: "discord:component-embed",
        type: "application/json",
        url: `${siteConfig.url}/~/embed${embed}`
      }
    ] : [],
  };
}

/** Title, description, canonical, Open Graph and Twitter card from one input. */
export function pageMetadata({
  title,
  description,
  path,
  image = siteConfig.ogImage,
  type = "website",
  embed,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "video.tv_show";
  embed?: string;
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    icons: pageIcons(embed),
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
