import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { io } from "next/cache";
import { Suspense } from "react";

import { CatalogFilters } from "@/components/catalog/filters";
import { CatalogResults } from "@/components/catalog/results";
import { CatalogSkeleton } from "@/components/catalog/skeleton";
import { PageScroll } from "@/components/shared/page-scroll";
import { loadFilters } from "@/lib/catalog/filters";
import { loadCatalog } from "@/lib/catalog/load";
import { catalogQueryOptions } from "@/lib/catalog/query";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function Catalog({ searchParams }: Props) {
  const filters = loadFilters(await searchParams);
  await io();
  const queryClient = new QueryClient();
  await queryClient.prefetchInfiniteQuery(catalogQueryOptions(filters, loadCatalog));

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

export default async function BrowsePage(props: Props) {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <Catalog {...props} />
    </Suspense>
  );
}
