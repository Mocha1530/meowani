import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import sanitizeHTML from "sanitize-html";

import { AnimeBanner } from "@/components/anime/banner";
import { AnimeCarousel } from "@/components/anime/carousel";
import { AnimeDetailSkeleton } from "@/components/anime/detail-skeleton";
import { AnimeTabs } from "@/components/anime/tabs";
import { PageScroll } from "@/components/shared/page-scroll";
import { getAnimeBySlug } from "@/lib/anime/detail";
import { pageMetadata } from "@/lib/metadata";
import { ogCardUrl } from "@/lib/og-card";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ animeId: string }> };

async function Anime({ params }: Props) {
  const anime = await getAnimeBySlug((await params).animeId);
  if (!anime) notFound();

  return (
    <PageScroll end>
      <AnimeBanner anime={anime} />
      <AnimeTabs anime={anime} />
      <AnimeCarousel
        title="Recommendations"
        animes={anime.recommendations}
        emptyMessage="No recommendations yet"
      />
    </PageScroll>
  );
}

export default function AnimePage(props: Props) {
  return (
    <Suspense 
      fallback={
        <PageScroll>
          <AnimeDetailSkeleton />
        </PageScroll>
      }
    >
      <Anime {...props} />
    </Suspense>
  )
}

/** Plain-text summary for meta tags. */
function toPlainText(html: string, max = 160) {
  const text = sanitizeHTML(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max)}...` : text;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const anime = await getAnimeBySlug((await params).animeId);
  if (!anime) {
    return { title: "Anime Not Found", description: "Anime not found" };
  }

  return pageMetadata({
    title: anime.title,
    description: toPlainText(anime.description || "No synopsis yet."),
    path: routes.anime(anime.id),
    image: ogCardUrl(anime),
    type: "video.tv_show",
    embed: `/anime/${anime.id}`,
  });
}
