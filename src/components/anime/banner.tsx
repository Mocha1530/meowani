"use client";

import { PlayIcon, Share2Icon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CoverDialog } from "@/components/anime/cover-dialog";
import { PAGE_X } from "@/components/shared/layout";
import { ShareDialog } from "@/components/shared/share-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/shadcn/utils";
import { formatEnum } from "@/utils/labels";
import type { AnimeDetail } from "@/utils/mapper";
import { getShimmerDataURL } from "@/utils/placeholder";

/** Headline facts; each links to the catalog filtered by it. */
function facts(anime: AnimeDetail) {
  return [
    anime.episodes && {
      label: `${anime.episodes} ${anime.episodes === 1 ? "Episode" : "Episodes"}`,
    },
    anime.format && {
      label: formatEnum(anime.format),
      href: routes.browse({ formats: anime.format }),
    },
    anime.status && {
      label: formatEnum(anime.status),
      href: routes.browse({ status: anime.status }),
    },
    anime.season && {
      label: `${formatEnum(anime.season)} ${anime.seasonYear ?? ""}`.trim(),
      href: routes.browse({ season: anime.season, year: anime.seasonYear }),
    },
  ].filter((fact): fact is { label: string; href?: string } => !!fact);
}

export function AnimeBanner({ anime }: { anime: AnimeDetail }) {
  const shimmer = getShimmerDataURL(anime.color || "#8bdfea");
  const released = anime.status !== "NOT_YET_RELEASED";

  return (
    <header className="shrink-0">
      <div className="relative h-56 sm:h-72 md:h-80">
        <Image
          src={anime.heroImage || shimmer}
          alt=""
          placeholder="blur"
          blurDataURL={shimmer}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
        <div className="absolute -inset-x-0 -bottom-px h-full bg-linear-to-t from-background via-background/60 to-transparent" />
      </div>

      <div
        className={cn(
          "relative -mt-32 flex flex-col items-center gap-4 sm:-mt-28 sm:flex-row sm:items-end sm:gap-6",
          PAGE_X,
        )}
      >
        <CoverDialog
          image={anime.image}
          fullImage={anime.coverLarge}
          title={anime.title}
          color={anime.color}
        />

        <div className="flex min-w-0 flex-col items-center gap-2.5 text-center sm:items-start sm:text-left">
          <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
            {!!anime.score && (
              <Badge
                variant="outline"
                className="h-6 border-cyan-500/20 bg-cyan-500/10 px-2.5 font-semibold text-cyan-500"
              >
                <StarIcon fill="currentColor" />
                <span className="sr-only">Score </span>
                {anime.score}%
              </Badge>
            )}
            {facts(anime).map(({ label, href }) => (
              <Badge
                key={label}
                className="h-6 px-2.5 font-semibold"
                asChild={!!href}
              >
                {href ? <Link href={href}>{label}</Link> : label}
              </Badge>
            ))}
          </div>

          <h1 className="line-clamp-3 text-2xl font-bold tracking-tight text-balance md:text-3xl">
            {anime.title}
          </h1>
          {anime.romajiTitle && anime.romajiTitle !== anime.title && (
            <p className="line-clamp-2 text-sm font-medium text-muted-foreground">
              {anime.romajiTitle}
            </p>
          )}

          <div className="hidden flex-wrap gap-2 sm:flex">
            {anime.genres.map((genre) => (
              <Badge
                key={genre}
                variant="secondary"
                className="h-auto px-2.5 py-1 font-semibold"
                asChild
              >
                <Link href={routes.browse({ genres: genre })}>{genre}</Link>
              </Badge>
            ))}
          </div>

          <div className="mt-1 flex gap-2">
            {released ? (
              <Button size="lg" asChild>
                <Link href={routes.watch(anime.id)}>
                  <PlayIcon fill="currentColor" />
                  Where to watch
                </Link>
              </Button>
            ) : (
              <Button size="lg" disabled>
                Not yet released
              </Button>
            )}
            <ShareDialog
              title={`${anime.title} on ${siteConfig.name}`}
              url={`${siteConfig.url}${routes.anime(anime.id)}`}
            >
              <Button size="lg" variant="outline" aria-label="Share">
                <Share2Icon />
              </Button>
            </ShareDialog>
          </div>
        </div>
      </div>
    </header>
  );
}
