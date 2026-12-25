import type { Metadata } from "next";
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageScroll } from "@/components/shared/page-scroll";
import { EmptyState } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { siteConfig } from "@/config/site";
import { getAnimeBySlug } from "@/lib/anime/detail";
import { pageIcons } from "@/lib/metadata";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ animeId: string; episode: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const anime = await getAnimeBySlug((await params).animeId);
  return {
    title: anime ? `Where to watch ${anime.title}` : "Anime Not Found",
    // The detail page is the canonical entry for a title.
    alternates: anime
      ? { canonical: `${siteConfig.url}${routes.anime(anime.id)}` }
      : undefined,
    icons: pageIcons(anime ? `/anime/${anime.id}` : undefined),
  };
}

/** Links to the services AniList lists as officially streaming a title. */
async function WhereToWatch({ params }: Props) {
  const anime = await getAnimeBySlug((await params).animeId);
  if (!anime) notFound();

  const services = anime.links.filter((link) => link.type === "STREAMING");

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 pt-4 md:pt-24">
      <div
        className="relative aspect-video overflow-hidden rounded-xl bg-muted"
        style={{ backgroundColor: anime.color ?? undefined }}
      >
        {anime.heroImage && (
          <Image
            src={anime.heroImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            loading="eager"
            className="object-cover"
          />
        )}
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-balance">
          {anime.title}
        </h1>
        <p className="text-sm text-muted-foreground">
          {`${siteConfig.name} doesn't host video. Watch on one of these official services.`}
        </p>
      </div>

      {services.length ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {services.map(({ site, url }) => (
            <li key={url}>
              <Button
                variant="outline"
                className="h-12 w-full justify-between"
                asChild
              >
                <Link href={url} target="_blank" rel="noreferrer">
                  {site}
                  <ExternalLinkIcon />
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState message="No official streaming service is listed for this title yet." />
      )}

      <Button variant="ghost" asChild>
        <Link href={routes.anime(anime.id)}>
          <ArrowLeftIcon />
          Back to details
        </Link>
      </Button>
    </div>
  );
}

export default function WatchPage(props: Props) {
  return (
    <PageScroll>
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-3xl space-y-6 px-4 pt-4 md:pt-24">
            <Skeleton className="aspect-video w-full rounded-xl" />
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-12 w-full" />
          </div>
        }
      >
        <WhereToWatch {...props} />
      </Suspense>
    </PageScroll>
  );
}
