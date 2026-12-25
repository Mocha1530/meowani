import { siteConfig } from "@/config/site";
import { routes } from "@/lib/routes";
import { serializeFilters, type Filters } from "@/lib/catalog/filters";
// import { serializeFilters } from "@/lib/catalog/filters";
import { formatEnum } from "@/utils/labels";
import type { AnimeDetail, AnimeSummary } from "@/utils/mapper";
import { toPlainText } from "@/utils/plain-text";
import {
  absolute,
  buttons,
  container,
  escape,
  gallery,
  MAX_BYTES,
  section,
  separator,
  text,
  type ComponentEmbed,
} from "./components";

const join = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" • ");

const lines = (...rows: string[]) => rows.filter(Boolean).join("\n");
const small = (row: string) => (row ? `-# ${row}` : "");

export function animeEmbed(anime: AnimeDetail): ComponentEmbed {
  const url = absolute(routes.anime(anime.id));
  const heading = lines(
    `### ${escape(anime.title)}`,
    small(
      join(
        anime.format && formatEnum(anime.format),
        join(
          anime.season && formatEnum(anime.season),
          String(anime.seasonYear ?? ""),
        ).replace(" • ", " "),
        escape(anime.studios.join(", ")),
      ),
    ),
    join(
      !!anime.score && `★ **${anime.score}%**`,
      !!anime.episodes && `**${anime.episodes}** episodes`,
      anime.status && formatEnum(anime.status),
    ),
    small(join(...anime.genres.slice(0, 4))),
  );

  const build = (synopsisLength: number) => container([
    ...(anime.banner ? [gallery(anime.banner)] : []),
    section(heading, anime.coverLarge),
    ...(anime.description && synopsisLength > 0 ? [
      separator(),
      text(escape(toPlainText(anime.description, synopsisLength))),
    ] : []),
    separator(),
    buttons(
      anime.status !== "NOT_YET_RELEASED" && [
        "Watch now",
        absolute(routes.watch(anime.id)),
      ],
      ["Details", url],
      !!anime.trailerUrl && ["Trailer", anime.trailerUrl],
    ),
  ]);

  let length = 220;
  let embed = build(length);
  while (length > 0 && Buffer.byteLength(JSON.stringify(embed)) > MAX_BYTES) {
    length -= 40;
    embed = build(length);
  }
  return embed;
}

function entry(anime: AnimeSummary, rank?: number) {
  const title = escape(anime.title.slice(0, 90));
  return section(
    lines(
      `**${rank ? `${rank} • ` : ""}${title}**`,
      small(
        join(
          anime.format && formatEnum(anime.format),
          !!anime.score && `★ ${anime.score}%`,
          !!anime.episodes && `${anime.episodes} episodes`,
        ),
      ),
    ),
    anime.image,
  );
}

export function libraryEmbed(trending: AnimeSummary[]): ComponentEmbed {
  return container([
    section(
      lines(
        `### ${siteConfig.name}`,
        "Find your next anime: what's trending, what's airing this season, and everything before it.",
      ),
      absolute(siteConfig.ogImage),
    ),
    separator(),
    text("**Trending now**"),
    ...trending.slice(0, 3).map((anime, index) => entry(anime, index + 1)),
    separator(),
    buttons(
      ["Open library", absolute(routes.library)],
      ["Browse", absolute(routes.browse())],
    ),
  ]);
}

export function browseEmbed(
  filters: Filters,
  results: AnimeSummary[],
): ComponentEmbed {
  const season = join(
    !!filters.season && formatEnum(filters.season),
    filters.year,
  ).replace(" • ", " ");
  const heading = filters.q 
    ? `Results for “${filters.q.slice(0, 60)}”`
    : join(`${filters.genres.slice(0, 2).join(" & ")} anime`.trim(), season);
  const sort = filters.sort.replace(/_DESC$/, "") || "POPULARITY";

  const query = serializeFilters(filters);
  const url = absolute(query.length < 400 ? `/browse${query}` : "/browse");

  return container([
    text(
      lines(
        `### ${escape(heading.charAt(0).toUpperCase() + heading.slice(1))}`,
        small(`Sorted by ${formatEnum(sort).toLowerCase()}`),
      ),
    ),
    separator(),
    ...(results.length 
      ? results.slice(0, 3).map((anime) => entry(anime)) 
      : [text("No titles match these filters.")]),
    separator(),
    buttons(["See all results", url]),
  ])
}