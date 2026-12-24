import { PlayIcon, TvIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/shadcn/utils";
import { formatEnum } from "@/utils/labels";
import type { AnimeSummary } from "@/utils/mapper";
import { getShimmerDataURL } from "@/utils/placeholder";

export type AnimeCardData = Pick<AnimeSummary, "title" | "image" | "color"> &
  Partial<
    Pick<AnimeSummary, "format" | "status" | "genres" | "episodes" | "chapters">
  >;

const TAG = "h-4 bg-primary px-1.5 text-[9px] text-primary-foreground";

/**
 * Poster card. Passing `href` makes it a link with a hover overlay.
 * `tag` is a small extra label such as a relation type or character role.
 */
export function AnimeCard({
  anime,
  href,
  tag,
  className,
}: {
  anime: AnimeCardData;
  href?: string;
  tag?: string | null;
  className?: string;
}) {
  const shimmer = getShimmerDataURL(anime.color || "#8bdfea");
  const count = anime.episodes
    ? `${anime.episodes} EPS`
    : anime.chapters
      ? `${anime.chapters} CHS`
      : null;

  const body = (
    <>
      <Card className="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-foreground/5 p-0 ring-1 ring-foreground/6 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-black/30 group-hover:ring-foreground/20">
        <Image
          src={anime.image || shimmer}
          alt=""
          placeholder="blur"
          blurDataURL={shimmer}
          fill
          sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 16vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {href && (
          // Pointer devices only; the title below carries the same text.
          <div
            aria-hidden
            className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
              <PlayIcon className="size-4" fill="currentColor" />
            </span>
            {!!anime.genres?.length && (
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1 bg-linear-to-t from-black/90 to-transparent p-2 pt-10">
                {anime.genres.slice(0, 3).map((genre) => (
                  <Badge key={genre} className="text-[10px]">
                    {genre}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>

      <div className="mt-2 space-y-1">
        {(anime.format || anime.status) && (
          <div className="flex items-center justify-between gap-1">
            {anime.format && (
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <TvIcon className="size-3" />
                {formatEnum(anime.format)}
              </span>
            )}
            {anime.status && (
              <Badge variant="outline" className={cn(TAG, "ml-auto")}>
                {formatEnum(anime.status)}
              </Badge>
            )}
          </div>
        )}
        <h3 className="line-clamp-2 text-xs font-semibold text-foreground/90 group-hover:text-foreground sm:text-[13px]">
          {anime.title}
        </h3>
        {(tag || count) && (
          <div className="flex items-center justify-between gap-1">
            {tag && (
              <Badge variant="outline" className={TAG}>
                {tag}
              </Badge>
            )}
            {count && (
              <span className="ml-auto text-[11px] text-muted-foreground">
                {count}
              </span>
            )}
          </div>
        )}
      </div>
    </>
  );

  const classes = cn("group relative block w-full rounded-xl", className);
  return href ? (
    <Link href={href} className={classes}>
      {body}
    </Link>
  ) : (
    <div className={classes}>{body}</div>
  );
}

export function AnimeCardSkeleton() {
  return (
    <div className="w-full">
      <Skeleton className="aspect-2/3 w-full rounded-xl" />
      <div className="mt-2 space-y-2">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}
