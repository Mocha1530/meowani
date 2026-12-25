"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import * as React from "react";
import { useInView } from "react-intersection-observer";
// import { useDebounce } from "use-debounce";

import { AnimeCard } from "@/components/anime/card";
import { EndOfContent } from "@/components/shared/end-of-content";
import { CARD_GRID, PAGE_X } from "@/components/shared/layout";
import { EmptyState, ErrorState } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { catalogQueryOptions } from "@/lib/catalog/query";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/shadcn/utils";
import { CardGridSkeleton } from "./skeleton";
import { useFilters } from "./use-filters";

export function CatalogResults() {
  // The inputs update on every keystroke; only the settled value is fetched.
  const [filters] = useFilters();
  // const [filters] = useDebounce(current, 350);
  const {
    data,
    isPending,
    isError,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useInfiniteQuery({
    ...catalogQueryOptions(filters),
    // Keep the current grid on screen while new filters load.
    placeholderData: (previous) => previous,
    retry: false, 
  });
  const { ref, inView } = useInView({ rootMargin: "600px" });

  React.useEffect(() => {
    // A failed page waits for the user instead of retrying in a loop.
    if (inView && hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      fetchNextPage();
    }
  }, [
    inView,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  ]);

  // AniList can repeat an entry across pages; keys must stay unique.
  const media = [
    ...new Map(
      data?.pages.flatMap((page) =>
        page.success ? page.media.map((m) => [m.id, m] as const) : [],
      ),
    ).values(),
  ];

  let content: React.ReactNode;
  if (isPending) {
    content = <CardGridSkeleton />;
  } else if (isError && !media.length) {
    content = (
      <ErrorState
        title="Couldn't load the catalog"
        message="AniList may be busy. Please try again."
        onRetry={() => refetch()}
      />
    );
  } else if (!media.length) {
    content = <EmptyState message="No titles match these filters." />;
  } else {
    content = (
      <>
        <div className={CARD_GRID}>
          {media.map((anime) => (
            <AnimeCard
              key={anime.id}
              anime={anime}
              href={routes.anime(anime.id)}
            />
          ))}
        </div>
        {isFetchingNextPage && <CardGridSkeleton count={12} />}
        {isFetchNextPageError && (
          <Button
            variant="outline"
            className="mx-auto flex"
            onClick={() => fetchNextPage()}
          >
            Couldn&apos;t load more — try again
          </Button>
        )}
        {hasNextPage ? <div ref={ref} className="h-1" /> : <EndOfContent />}
      </>
    );
  }

  return <div className={cn("space-y-5", PAGE_X)}>{content}</div>;
}
