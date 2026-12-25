// import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";

import { AnimeCarousel } from "@/components/anime/carousel";
import { Spotlight, SpotlightUnavailable } from "@/components/anime/spotlight";
// import { popular, seasonal, trending } from "@/constants/anilist/queries";
// import { anilistRequest } from "@/lib/anilist/client";
import { getList } from "@/lib/anime/lists";
import { routes } from "@/lib/routes";
// import type { PopularQuery } from "@/types/anilist-types";
import { AnimeSeason } from "@/utils/current-season";
import { toSummaries, type AnimeSummary } from "@/utils/mapper";

/*
const LISTS = { trending, popular, seasonal };

/ Cached list fetch. Failures throw, so they are never cached. /
async function getList(
  list: keyof typeof LISTS,
  variables: Record<string, string | number>,
  life: "weeks" | "days" | "hours" | "minutes" | "seconds" = "hours",
) {
  "use cache";
  switch (life) {
    case "weeks":
      cacheLife("weeks");
      break;
    case "days":
      cacheLife("days");
      break;
    case "hours":
      cacheLife("hours");
      break;
    case "minutes":
      cacheLife("minutes");
      break;
    case "seconds":
      cacheLife("seconds");
      break;
    default:
      cacheLife("hours");
  }
  // cacheLife(life);
  cacheTag("library");

  const raw = await anilistRequest<PopularQuery>(LISTS[list], {
    page: 1,
    perPage: 12,
    ...variables,
  });
  return toSummaries(raw.Page?.media);
}
*/

/** Pairs a fetch with its uncached fallback and renders the row. */
async function Row({
  title,
  href,
  fetcher,
}: {
  title: string;
  href: string;
  fetcher: () => Promise<AnimeSummary[]>;
}) {
  let animes: AnimeSummary[] = [];
  let failed = false;
  try {
    animes = await fetcher();
  } catch (error) {
    failed = true;
    console.error(`[Library] ${title}`, error);
  }

  return (
    <AnimeCarousel
      title={title}
      href={href}
      animes={animes}
      emptyMessage={failed ? "Couldn't load this list right now" : undefined}
    />
  );
}

async function SeasonRow({ title, next }: { title: string; next?: boolean }) {
  await connection(); // The current season depends on request time.
  const { season, year } = next ? AnimeSeason.now().next() : AnimeSeason.now();

  return (
    <Row
      title={title}
      href={routes.browse({ season, year })}
      fetcher={() => getList("seasonal", { season, seasonYear: year })}
    />
  );
}

export async function SpotlightSection() {
  let items: AnimeSummary[];
  try {
    items = await getList("trending", {}, "weeks");
  } catch (error) {
    console.error("[Library] Spotlight", error);
    return <SpotlightUnavailable />;
  }
  return <Spotlight items={items.slice(0, 9)} />;
}

/** The rows under the spotlight, in page order. Add a row here. */
export const librarySections = [
  {
    title: "Trending Now",
    render: (title: string) => (
      <Row
        title={title}
        href={routes.browse({ sort: "TRENDING_DESC" })}
        fetcher={() => getList("trending", {})}
      />
    ),
  },
  {
    title: "Popular This Season",
    render: (title: string) => <SeasonRow title={title} />,
  },
  {
    title: "All Time Popular",
    render: (title: string) => (
      <Row
        title={title}
        href={routes.browse({ sort: "POPULARITY_DESC" })}
        fetcher={() => getList("popular", {})}
      />
    ),
  },
  {
    title: "Upcoming Anime",
    render: (title: string) => <SeasonRow title={title} next />,
  },
];

