import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

import { CatalogFilters } from "@/components/catalog/filters";
import { CatalogResults } from "@/components/catalog/results";
import { PageScroll } from "@/components/shared/page-scroll";
import { loadFilters } from "@/lib/catalog/filters";
import { catalogQueryOptions } from "@/lib/catalog/query";

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const filters = loadFilters(await searchParams);
  const queryClient = new QueryClient();
  await queryClient.prefetchInfiniteQuery(catalogQueryOptions(filters));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageScroll className="md:pt-16">
        <h1 className="sr-only">Browse anime</h1>
        <CatalogFilters />
        <CatalogResults />
      </PageScroll>
    </HydrationBoundary>
  );
}
