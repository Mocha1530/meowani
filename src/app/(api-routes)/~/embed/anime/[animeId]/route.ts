import type { NextRequest } from "next/server";

import { getAnimeBySlug } from "@/lib/anime/detail";
import { animeEmbed } from "@/lib/discord/layouts";
import { embedResponse } from "@/lib/discord/response";

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ animeId: string }> },
) {
  const { animeId } = await params;
  return embedResponse(async () => {
    const anime = await getAnimeBySlug(animeId);
    return anime && animeEmbed(anime);
  });
}