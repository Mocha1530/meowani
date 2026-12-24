import { Suspense } from "react";

import { AnimeCarouselSkeleton } from "@/components/anime/carousel-skeleton";
import { SpotlightSkeleton } from "@/components/anime/spotlight";
import { PageScroll } from "@/components/shared/page-scroll";
import { librarySections, SpotlightSection } from "./sections";

export default function LibraryPage() {
  return (
    <PageScroll end>
      <h1 className="sr-only">Anime library</h1>
      <Suspense fallback={<SpotlightSkeleton />}>
        <SpotlightSection />
      </Suspense>
      {librarySections.map(({ title, render }) => (
        <Suspense
          key={title}
          fallback={<AnimeCarouselSkeleton title={title} />}
        >
          {render(title)}
        </Suspense>
      ))}
    </PageScroll>
  );
}
