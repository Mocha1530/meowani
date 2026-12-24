import type {
  AdvancedSearchQueryVariables,
  MediaFormat,
  MediaSeason,
  MediaSort,
  MediaStatus,
} from "@/types/anilist-types";
import type { Filters } from "./filters";
import { catalogOptions, type Option } from "./options";

/** Ignore hand-typed URL values AniList would reject. */
function known<T extends string>(options: Option[], value: string) {
  return options.find((o) => o.value.toLowerCase() === value.toLowerCase())
    ?.value as T | undefined;
}

const knownList = <T extends string>(options: Option[], values: string[]) => {
  const result = values.flatMap((v) => known<T>(options, v) ?? []);
  return result.length ? result : undefined;
};

const int = (value: string) => {
  const parsed = Number(value);
  return value.trim() && Number.isInteger(parsed) ? parsed : undefined;
};

/** URL filters → AniList variables. `undefined` keys are dropped from JSON. */
export function toSearchVariables(filters: Filters, page: number) {
  const year = int(filters.year);
  return {
    page,
    type: "ANIME",
    search: filters.q.trim() || undefined,
    genres: knownList(catalogOptions.genres, filters.genres),
    tags: knownList(catalogOptions.tags, filters.tags),
    format: knownList<MediaFormat>(catalogOptions.formats, filters.formats),
    seasonYear: year,
    season: known<MediaSeason>(catalogOptions.season, filters.season),
    status: known<MediaStatus>(catalogOptions.status, filters.status),
    sort: [
      known<MediaSort>(catalogOptions.sort, filters.sort) ?? "POPULARITY_DESC",
    ],
    durationGreater: int(filters.minDuration),
    durationLesser: int(filters.maxDuration),
    episodesGreater: int(filters.minEpisodes),
    episodesLesser: int(filters.maxEpisodes),
  } as AdvancedSearchQueryVariables;
}
