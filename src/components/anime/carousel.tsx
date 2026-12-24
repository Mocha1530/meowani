"use client";

import { AnimeCard } from "@/components/anime/card";
import { CardCarousel } from "@/components/shared/card-carousel";
import { PAGE_X } from "@/components/shared/layout";
import { Section } from "@/components/shared/section";
import { EmptyState } from "@/components/shared/states";
import { routes } from "@/lib/routes";
import type { AnimeSummary } from "@/utils/mapper";

/** A titled row of anime, with its own empty state. */
export function AnimeCarousel({
  title,
  animes,
  href,
  emptyMessage = "No anime found",
}: {
  title: string;
  animes: AnimeSummary[];
  href?: string;
  emptyMessage?: string;
}) {
  return (
    <Section title={title} href={href}>
      {animes.length ? (
        <CardCarousel items={animes} getKey={(a) => a.id} className={PAGE_X}>
          {(anime) => <AnimeCard anime={anime} href={routes.anime(anime.id)} />}
        </CardCarousel>
      ) : (
        <div className={PAGE_X}>
          <EmptyState message={emptyMessage} />
        </div>
      )}
    </Section>
  );
}
