import { NextResponse } from "next/server";

import type { ComponentEmbed } from "./components";

export async function embedResponse(
  build: () => Promise<ComponentEmbed | null>,
) {
  try {
    const embed = await build();
    return embed ? NextResponse.json(embed) : new NextResponse(null, { status: 404 });
  } catch (error) {
    console.error("[Embed]", error instanceof Error ? error.message : error);
    return new NextResponse(null, { status: 502 });
  }
}