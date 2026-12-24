/** Domains (and their subdomains) that remote images may come from. */
export const remoteImageHosts = ["anilist.co", "noitatnemucod.net"];

export const remoteImagePatterns = remoteImageHosts.map((host) => ({
  protocol: "https" as const,
  hostname: `**.${host}`,
  port: "",
  pathname: "/**",
}));
