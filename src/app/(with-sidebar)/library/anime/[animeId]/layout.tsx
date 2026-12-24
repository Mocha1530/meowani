import { Suspense } from "react";

import { AnimeDetailSkeleton } from "@/components/anime/detail-skeleton";
import { PageScroll } from "@/components/shared/page-scroll";

export default function AnimeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <PageScroll>
          <AnimeDetailSkeleton />
        </PageScroll>
      }
    >
      {children}
    </Suspense>
  );
}
