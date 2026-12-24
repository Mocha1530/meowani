import { AnimeCarouselSkeleton } from "@/components/anime/carousel-skeleton";
import { PAGE_X } from "@/components/shared/layout";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/shadcn/utils";

export function AnimeDetailSkeleton() {
  return (
    <>
      <div className="shrink-0">
        <Skeleton className="h-56 rounded-none sm:h-72 md:h-80" />
        <div
          className={cn(
            "relative -mt-32 flex flex-col items-center gap-4 sm:-mt-28 sm:flex-row sm:items-end sm:gap-6",
            PAGE_X,
          )}
        >
          <Skeleton className="h-[245px] w-[170px] shrink-0 rounded-xl sm:h-[270px] sm:w-[180px] md:h-[300px] md:w-[200px]" />
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <Skeleton className="h-6 w-56" />
            <Skeleton className="h-8 w-72" />
            <Skeleton className="h-9 w-48" />
          </div>
        </div>
      </div>
      <div className={cn("space-y-4", PAGE_X)}>
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-48 w-full" />
      </div>
      <AnimeCarouselSkeleton title="Recommendations" />
    </>
  );
}
