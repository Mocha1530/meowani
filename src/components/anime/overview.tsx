"use client";

import {
  Building2Icon,
  ChevronDownIcon,
  InfoIcon,
  PlayIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import sanitizeHTML from "sanitize-html";

import { ChipList } from "@/components/shared/chip-list";
import { Button } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/shadcn/utils";
import { DateFormatter } from "@/utils/formatter";
import { formatEnum } from "@/utils/labels";
import type { AnimeDetail } from "@/utils/mapper";

const PANEL = "rounded-lg border bg-white/3 p-3 lg:p-5";

function Synopsis({ html }: { html: string | null }) {
  const [open, setOpen] = useState(false);
  const clean = sanitizeHTML(html || "<i>No synopsis yet.</i>", {
    allowedTags: ["i", "b", "em", "strong", "br", "p"],
    allowedAttributes: {},
  });
  const long = clean.length > 280;

  return (
    <section className={PANEL}>
      <h2 className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
        <InfoIcon size={12} />
        Synopsis
      </h2>
      {/* Clamped with CSS, so markup is never cut mid-tag. */}
      <div
        className={cn(
          "text-sm leading-relaxed text-foreground/80",
          long && !open && "line-clamp-5 lg:line-clamp-none",
        )}
        dangerouslySetInnerHTML={{ __html: clean }}
      />
      {long && (
        <Button
          variant="secondary"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-3 w-full lg:hidden"
        >
          {open ? "Read less" : "Read more"}
        </Button>
      )}
    </section>
  );
}

export function Overview({ anime }: { anime: AnimeDetail }) {
  const [infoOpen, setInfoOpen] = useState(false);
  const airing = anime.nextEpisode
    ? new DateFormatter(anime.nextEpisode.airingAt)
    : null;
  const tracking = anime.links.filter((link) => link.type !== "STREAMING");

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-6">
      <div className="flex flex-col gap-3 lg:col-span-8">
        {airing && anime.nextEpisode && (
          <p
            className="flex flex-wrap gap-x-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm"
            suppressHydrationWarning
          >
            <span className="font-medium">
              Episode {anime.nextEpisode.episode}
            </span>
            <span suppressHydrationWarning>airs {airing.diff}</span>
            <span className="text-muted-foreground" suppressHydrationWarning>
              {airing.formatted}
            </span>
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          {anime.releaseDate && (
            <span className="rounded-md border bg-input/30 px-3 py-1.5">
              {anime.status === "NOT_YET_RELEASED" ? "Airing" : "Aired"}{" "}
              {anime.releaseDate}
              {anime.endDate && ` – ${anime.endDate}`}
            </span>
          )}
          {anime.format && (
            <span className="rounded-md border bg-input/30 px-3 py-1.5">
              {formatEnum(anime.format)}
            </span>
          )}
          {anime.trailerUrl && (
            <Button variant="outline" className="ml-auto rounded-full" asChild>
              <Link href={anime.trailerUrl} target="_blank" rel="noreferrer">
                <PlayIcon fill="currentColor" />
                Trailer
              </Link>
            </Button>
          )}
        </div>

        <Synopsis html={anime.description} />
      </div>

      <aside className={cn(PANEL, "h-fit lg:col-span-4 lg:h-full")}>
        <Button
          variant="ghost"
          onClick={() => setInfoOpen(!infoOpen)}
          aria-expanded={infoOpen}
          className="w-full justify-between lg:hidden"
        >
          {infoOpen ? "Hide info" : "Show more info"}
          <ChevronDownIcon className={cn(infoOpen && "rotate-180")} />
        </Button>
        <div
          className={cn(
            "space-y-4 lg:block",
            infoOpen ? "mt-3 block lg:mt-0" : "hidden",
          )}
        >
          <ChipList
            title="Studios"
            icon={<Building2Icon size={11} />}
            items={anime.studios.map((label) => ({ label }))}
          />
          <ChipList
            title="Genres"
            items={anime.genres.map((genre) => ({
              label: genre,
              href: routes.browse({ genres: genre }),
            }))}
          />
          <ChipList
            title="Tags"
            limit={10}
            items={anime.tags.map((tag) => ({
              label: tag,
              href: routes.browse({ tags: tag }),
            }))}
          />
          <ChipList
            title="Synonyms"
            limit={6}
            items={anime.synonyms.map((label) => ({ label }))}
          />
          <ChipList
            title="Links"
            items={tracking.map((link) => ({
              label: link.site,
              href: link.url,
              external: true,
            }))}
          />
        </div>
      </aside>
    </div>
  );
}
