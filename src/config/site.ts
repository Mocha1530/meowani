/** Everything that identifies this deployment. Change it here, not in pages. */
export const siteConfig = {
  name: "MeowAni",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://meowani.site",
  statusUrl: "https://status.meowani.site/",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-LNNQQ01K4K",
  description:
    "Watch anime online for free with no ads. Stream your favorite anime series in HD quality.",
  ogImage: "/assets/logo/logo-4.png",
  themeColor: "#8bdfea",
} as const;
