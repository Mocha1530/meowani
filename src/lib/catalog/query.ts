import type  { Filters } from "./filters";
import type { CatalogPage } from "./load";
import { requestCatalog } from "./request";

/** Shared by the server prefetch and the client, so their cache keys match. */
export const catalogQueryOptions = (filters: Filters, load: typeof requestCatalog = requestCatalog) => ({
  queryKey: ["catalog", filters] as const,
  queryFn: async ({ pageParam }: { pageParam: number }) => {
    const result = await load(filters, pageParam);
    if (!result.success) throw new Error(result.error);
    return result;
  },
  initialPageParam: 1,
  getNextPageParam: (
    last: CatalogPage,
    _pages: unknown,
    lastPage: number,
  ) => (last.success && last.hasNextPage ? lastPage + 1 : undefined),
  staleTime: 5 * 60 * 1000,
});
