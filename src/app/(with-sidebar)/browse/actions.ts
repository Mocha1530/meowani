"use server";

import { anilistRequest } from "@/lib/anilist/client";
import { advancedsearch, advancedstudio } from "@/constants/anilist/queries";
import type {
  AdvancedSearchQuery,
  AdvancedStudioSearchQuery,
} from "@/types/anilist-types";
import type { Filters } from "@/lib/catalog/filters";
import { toSearchVariables } from "@/lib/catalog/variables";
import { compact, toSummaries, type AnimeSummary } from "@/utils/mapper";

export type CatalogPage =
  | { success: true; hasNextPage: boolean; media: AnimeSummary[] }
  | { success: false; error: string };

/**
 * One page of the catalog. AniList can only filter a studio's media by sort and
 * page, so choosing a studio ignores the other filters (the UI says so).
 */
export async function fetchCatalog(
  filters: Filters,
  page: number,
): Promise<CatalogPage> {
  try {
    const variables = toSearchVariables(filters, page);
    const studioId = Number(filters.studio);

    if (studioId) {
      const raw = await anilistRequest<AdvancedStudioSearchQuery>(
        advancedstudio,
        { page, sort: variables.sort, studioId },
      );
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
  } catch (error) {
    console.error("[Catalog]", error);
    return { success: false, error: "Failed to load the catalog" };
  }
}
