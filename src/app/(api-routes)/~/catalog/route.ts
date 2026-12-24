import { NextResponse, type NextRequest } from "next/server";

import { loadFilters } from "@/lib/catalog/filters";
import { loadCatalog } from "@/lib/catalog/load";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = Math.max(1, Math.trunc(Number(searchParams.get("page"))) || 1);
  const result = await loadCatalog(loadFilters(searchParams), page);

  return NextResponse.json(result, { status: result.success ? 200 : 502 });
}