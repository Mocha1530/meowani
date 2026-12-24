"use client";

import { AnimeCard } from "@/components/anime/card";
import { CardCarousel } from "@/components/shared/card-carousel";
import { EmptyState } from "@/components/shared/states";
import { formatEnum } from "@/utils/labels";
import type { Character } from "@/utils/mapper";

export function Characters({ items }: { items: Character[] }) {
  if (!items.length) return <EmptyState message="No characters" />;

  return (
    <CardCarousel items={items} getKey={(c) => c.id}>
      {(character) => (
        <AnimeCard
          anime={{ title: character.name, image: character.image, color: null }}
          tag={character.role ? formatEnum(character.role) : null}
        />
      )}
    </CardCarousel>
  );
}
