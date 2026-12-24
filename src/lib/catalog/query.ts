import { fetchCatalog } from "@/app/(with-sidebar)/browse/actions";
import type { Filters } from "./filters";

/** Shared by the server prefetch and the client, so their cache keys match. */
export const catalogQueryOptions = (filters: Filters) => ({
  queryKey: ["catalog", filters] as const,
  queryFn: async ({ pageParam }: { pageParam: number }) => {
    const result = await fetchCatalog(filters, pageParam);
    if (!result.success) throw new Error(result.error);
    return result;
  },
  initialPageParam: 1,
  getNextPageParam: (
    last: Awaited<ReturnType<typeof fetchCatalog>>,
    _pages: unknown,
    lastPage: number,
  ) => (last.success && last.hasNextPage ? lastPage + 1 : undefined),
  staleTime: 5 * 60 * 1000,
});
