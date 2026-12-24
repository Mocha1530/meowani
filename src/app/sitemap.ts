import type { DocumentNode } from "graphql";
import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import {
  popular,
  seasonal,
  top100anime,
  trending,
} from "@/constants/anilist/queries";
import { siteConfig } from "@/config/site";
import { anilistRequest } from "@/lib/anilist/client";
import { routes } from "@/lib/routes";
import type { PopularQuery } from "@/types/anilist-types";
import { AnimeSeason } from "@/utils/current-season";
import { getISOWithOffset } from "@/utils/date";
import { toSummaries } from "@/utils/mapper";

/** Slugs of the anime worth indexing. Throws (uncached) if every list fails. */
async function getSitemapData() {
  "use cache";
  cacheLife("weeks");

  const { season, year } = AnimeSeason.now();
  const request = (query: DocumentNode, extra: object = {}) =>
    anilistRequest<PopularQuery>(query, { page: 1, perPage: 15, ...extra });

  const results = await Promise.allSettled([
    request(trending),
    request(top100anime),
    request(seasonal, { season, seasonYear: year }),
    request(popular),
  ]);
  const media = results.flatMap((result) =>
    result.status === "fulfilled" ? toSummaries(result.value.Page?.media) : [],
  );
  if (!media.length) throw new Error("[Sitemap] every AniList request failed");

  return {
    slugs: [...new Set(media.map((anime) => anime.id))],
    lastModified: getISOWithOffset(
      new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Singapore" }),
      ),
      8,
    ),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Outside the cache: a failed fetch still yields the static pages.
  const data = await getSitemapData().catch((error) => {
    console.error(error);
    return null;
  });
  const entry = (path: string) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: data?.lastModified,
  });

  return [
    { ...entry(""), changeFrequency: "yearly", priority: 0.8 },
    { ...entry(routes.library), changeFrequency: "weekly", priority: 1 },
    { ...entry(routes.browse()), priority: 0.5 },
    ...(data?.slugs.map((slug) => entry(routes.anime(slug))) ?? []),
  ];
}
