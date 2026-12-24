import { AnimeCardSkeleton } from "@/components/anime/card";
import { CARD_SLIDE, PAGE_X } from "@/components/shared/layout";
import { Section } from "@/components/shared/section";
import { cn } from "@/lib/shadcn/utils";

export function AnimeCarouselSkeleton({ title }: { title: string }) {
  return (
    <Section title={title}>
      <div className={cn("overflow-hidden", PAGE_X)}>
        <div className="-ml-4 flex">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={CARD_SLIDE}>
              <AnimeCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
