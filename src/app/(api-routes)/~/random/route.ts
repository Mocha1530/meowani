import { connection, NextResponse } from "next/server";

import { getRandomAnime } from "@/lib/anime/random";

export async function GET() {
    await connection();

    return NextResponse.json({ slug: await getRandomAnime() });
}