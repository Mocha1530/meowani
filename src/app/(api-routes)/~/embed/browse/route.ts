import type { NextRequest } from "next/server";

import { loadFilters } from "@/lib/catalog/filters";
import { loadCatalog } from "@/lib/catalog/load";
import { browseEmbed } from "@/lib/discord/layouts";
import { embedResponse } from "@/lib/discord/response";

export async function GET(request: NextRequest) {
  const filters = loadFilters(request.nextUrl.searchParams);
  return embedResponse(async() => {
    const result = await loadCatalog(filters, 1);
    if (!result.success) throw new Error(result.error);
    return browseEmbed(filters, result.media)
  });
}