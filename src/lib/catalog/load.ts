import { cacheLife } from "next/cache";

import { anilistRequest } from "@/lib/anilist/client";
import { advancedsearch, advancedstudio } from "@/constants/anilist/queries";
import type {
  AdvancedSearchQuery,
  AdvancedStudioSearchQuery,
} from "@/types/anilist-types";
import type { Filters } from "@/lib/catalog/filters";
import { toSearchVariables } from "@/lib/catalog/variables";
import { compact, toSummaries, type AnimeSummary } from "@/utils/mapper";

export type CatalogPage = { success: true; hasNextPage: boolean, media: AnimeSummary[]} | { success: false, error: string };

export async function loadCatalog(filters: Filters, page: number): Promise<CatalogPage> {
  try {
    return await fetchPage(filters, page);
  } catch (error) {
    console.error("[Catalog]", error instanceof Error ? error.message : error);
    return { success: false, error: "Failed to load catalog" };
  }
}

async function fetchPage(filters: Filters, page: number): Promise<CatalogPage> {
  "use cache";
  cacheLife("minutes");

  const variables = toSearchVariables(filters, page);
  const studioId = Number(filters.studio);

  if (studioId) {
    const raw = await anilistRequest<AdvancedStudioSearchQuery>(advancedstudio, { page, sort: variables.sort, studioId});
    const media = compact(raw.Studio?.media?.nodes).filter(
      (m) => m.type === "ANIME" && !m.isAdult,
    );
    return {
      success: true,
      hasNextPage: !!raw.Studio?.media?.pageInfo?.hasNextPage,
      media: toSummaries(media),
    };
  }

  const raw = await anilistRequest<AdvancedSearchQuery>(
    advancedsearch,
    variables,
  );
  return {
    success: true,
    hasNextPage: !!raw.Page?.pageInfo?.hasNextPage,
    media: toSummaries(raw.Page?.media),
  };
}