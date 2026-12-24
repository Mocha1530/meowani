import { ClientError } from "graphql-request";
import { cacheLife, cacheTag } from "next/cache";
import { cache } from "react";

import { animeInfo } from "@/constants/anilist/queries";
import { anilistRequest } from "@/lib/anilist/client";
import type { AnimeInfoQuery } from "@/types/anilist-types";
import { TitleSlug } from "@/utils/formatter";
import { toAnimeDetail } from "@/utils/mapper";

async function fetchMedia(id: number) {
  "use cache";
  cacheLife("minutes");
  cacheTag(`anime-${id}`);

  try {
    return (await anilistRequest<AnimeInfoQuery>(animeInfo, { id })).Media;
  } catch (error) {
    // Handled in here: errors lose their class when they cross "use cache".
    if (error instanceof ClientError && error.response.status === 404) {
      return null;
    }
    throw error;
  }
}

/**
 * The anime behind a route slug such as "some-title-12345", or `null` when
 * there's nothing to show. Deduplicated per request, so metadata and page
 * share one lookup. Other AniList failures throw to the error boundary.
 */
export const getAnimeBySlug = cache(async (slug: string) => {
  let id: number;
  try {
    id = new TitleSlug(slug).getId();
  } catch {
    return null;
  }

  const media = await fetchMedia(id);
  if (!media || media.type !== "ANIME" || media.format === "MUSIC") return null;
  return toAnimeDetail(media);
});
