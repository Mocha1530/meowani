import { cacheLife, cacheTag } from "next/cache";

import { popular, seasonal, trending } from "@/constants/anilist/queries";
import { anilistRequest } from "@/lib/anilist/client";
import type { PopularQuery } from "@/types/anilist-types";
import { toSummaries } from "@/utils/mapper";

const LISTS = { trending, popular, seasonal };

/**
 * Cached list fetch. Failures throw, so they are never cached. it takes the
 * query's name: "use cache" arguments must be plain data, and a parsed GraphQL
 * document isn't.
 */
export async function getList(
  list: keyof typeof LISTS,
  variables: Record<string, string | number>,
  life: "weeks" | "days" | "hours" | "minutes" | "seconds" = "hours",
) {
  "use cache";
  switch (life) {
    case "weeks":
      cacheLife("weeks")
      break;
    case "days":
      cacheLife("days")
      break;
    case "hours":
      cacheLife("hours")
      break;
    case "minutes":
      cacheLife("minutes")
      break;
    case "seconds":
      cacheLife("seconds")
      break;
    default:
      cacheLife("hours")
  };
  cacheTag("library");

  const raw = await anilistRequest<PopularQuery>(LISTS[list], {
    page: 1,
    perPage: 12,
    ...variables,
  });
  return toSummaries(raw.Page?.media);
}