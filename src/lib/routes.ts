import { TitleSlug } from "@/utils/formatter";

/** Every in-app URL is built here so a route change is a one-line edit. */
export const routes = {
  home: "/",
  library: "/library",
  anime: (slug: string) => `/library/anime/${slug}`,
  watch: (slug: string, episode: number = 1) =>
    `/library/watch/${slug}/${episode}`,
  /** Keys match the query params read by the catalog filters. */
  browse: (params: Record<string, string | number | undefined | null> = {}) => {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    }
    return query.size ? `/browse?${query}` : "/browse";
  },
};

export const animeSlug = (title: string | null | undefined, id: number) =>
  TitleSlug.fromTitle(title || "anime", id).toString();
