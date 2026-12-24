import type { CatalogPage } from "./load";
import { serializeFilters, type Filters } from "./filters";

export async function requestCatalog(
  filters: Filters,
  page: number,
): Promise<CatalogPage> {
  const response = await fetch(`/~/catalog${serializeFilters({ ...filters, page })}`);
  if (!response.ok) throw new Error("Failed to load the catalog");
  return response.json();
}