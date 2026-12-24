import { AnimeCardSkeleton } from "@/components/anime/card";
import { CARD_GRID, PAGE_X } from "@/components/shared/layout";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/shadcn/utils";

export function CardGridSkeleton({ count = 24 }: { count?: number }) {
  return (
    <div className={CARD_GRID}>
      {Array.from({ length: count }, (_, i) => (
        <AnimeCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function CatalogSkeleton() {
  return (
    <div className={cn("flex w-full flex-col gap-5 overflow-hidden md:pt-16", PAGE_X)}>
      <Skeleton className="h-10 w-full shrink-0" />
      <CardGridSkeleton />
    </div>
  );
}
