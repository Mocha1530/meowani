"use client";

import { useState } from "react";

import { AnimeCard } from "@/components/anime/card";
import { CardCarousel } from "@/components/shared/card-carousel";
import { EmptyState } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { formatEnum } from "@/utils/labels";
import type { AnimeRelation } from "@/utils/mapper";

const label = (relation: AnimeRelation) =>
  relation.relationType ? formatEnum(relation.relationType) : "Other";

export function Relations({ items }: { items: AnimeRelation[] }) {
  const [active, setActive] = useState("All");
  if (!items.length) return <EmptyState message="No relations" />;

  const filters = ["All", ...new Set(items.map(label))];
  const visible =
    active === "All" ? items : items.filter((item) => label(item) === active);

  return (
    <div className="space-y-4">
      {filters.length > 2 && (
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={active === filter ? "default" : "outline"}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
              className="text-xs font-semibold uppercase tracking-wide"
            >
              {filter}
            </Button>
          ))}
        </div>
      )}
      {/* Remount on filter change so the track starts at the beginning. */}
      <CardCarousel key={active} items={visible} getKey={(a) => a.id}>
        {(anime) => (
          <AnimeCard
            anime={{ ...anime, status: null }}
            tag={label(anime)}
            // Manga and music videos have no detail page here.
            href={
              anime.mediaType === "ANIME" && anime.format !== "MUSIC"
                ? routes.anime(anime.id)
                : undefined
            }
          />
        )}
      </CardCarousel>
    </div>
  );
}
