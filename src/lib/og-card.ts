import type { AnimeDetail } from "@/utils/mapper";
import { formatEnum } from "@/utils/labels";

const ENDPOINT = "https://source.meowani.site/assets/card";

/** URL of the generated social-share image for an anime. */
export function ogCardUrl(anime: AnimeDetail) {
  const params = new URLSearchParams();
  const set = (key: string, value: string | number | null | undefined) => {
    if (value) params.set(key, String(value));
  };

  set("season", anime.season && formatEnum(anime.season));
  set("year", anime.seasonYear);
  set("mediaType", anime.format && formatEnum(anime.format));
  set("title", anime.title);
  set("studio", anime.studios.join(", "));
  set("genre", anime.genres.join(", "));
  set("imageUrl", anime.coverLarge);
  set("episodes", anime.episodes);

  return `${ENDPOINT}?${params}`;
}
