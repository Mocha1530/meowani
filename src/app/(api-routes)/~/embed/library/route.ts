import { connection } from "next/server";

import { getList } from "@/lib/anime/lists";
import { libraryEmbed } from "@/lib/discord/layouts";
import { embedResponse } from "@/lib/discord/response";

export async function GET() {
  await connection();
  return embedResponse(async () =>
    libraryEmbed(await getList("trending", {})),
  );
}