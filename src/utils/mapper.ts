import type {
  AnimeInfoQuery,
  MediaFormat,
  MediaRelation,
  MediaStatus,
  MediaType,
} from "@/types/anilist-types";
import { animeSlug } from "@/lib/routes";
import { formatYearMonth } from "@/utils/formatter";

/** The one shape every anime card renders. Enums stay raw; see utils/labels. */
export interface AnimeSummary {
  id: string;
  title: string;
  image: string | null;
  banner: string | null;
  color: string | null;
  format: MediaFormat | null;
  status: MediaStatus | null;
  genres: string[];
  episodes: number | null;
  chapters: number | null;
  description: string | null;
  score: number | null;
}

export interface AnimeRelation extends AnimeSummary {
  relationType: MediaRelation | null;
  mediaType: MediaType | null;
}

export interface Character {
  id: number;
  role: string | null;
  name: string;
  image: string | null;
}

/** The subset of AniList `Media` a card needs. Every query result fits it. */
export interface MediaLike {
  id: number;
  title?: { english?: string | null; romaji?: string | null } | null;
  coverImage?: { large?: string | null; color?: string | null } | null;
  bannerImage?: string | null;
  format?: MediaFormat | null;
  status?: MediaStatus | null;
  genres?: (string | null)[] | null;
  episodes?: number | null;
  chapters?: number | null;
  description?: string | null;
  averageScore?: number | null;
}

/** Drop the null holes AniList allows inside its lists. */
export const compact = <T>(list: (T | null | undefined)[] | null | undefined) =>
  (list ?? []).filter((item): item is T => item != null);

export const mediaTitle = (media: MediaLike) =>
  media.title?.english || media.title?.romaji || "Untitled";

export function toSummary(media: MediaLike): AnimeSummary {
  const title = mediaTitle(media);
  return {
    id: animeSlug(title, media.id),
    title,
    image: media.coverImage?.large ?? null,
    banner: media.bannerImage ?? null,
    color: media.coverImage?.color ?? null,
    format: media.format ?? null,
    status: media.status ?? null,
    genres: compact(media.genres),
    episodes: media.episodes ?? null,
    chapters: media.chapters ?? null,
    description: media.description ?? null,
    score: media.averageScore ?? null,
  };
}

export const toSummaries = (
  media: (MediaLike | null | undefined)[] | null | undefined,
) => compact(media).map(toSummary);

export function toAnimeDetail(media: NonNullable<AnimeInfoQuery["Media"]>) {
  const { nextAiringEpisode: next, startDate, endDate } = media;
  const yearMonth = (date: typeof startDate) =>
    date?.year && date.month ? formatYearMonth(date.year, date.month) : null;

  return {
    ...toSummary(media),
    numericId: media.id,
    romajiTitle: media.title?.romaji ?? null,
    coverLarge: media.coverImage?.extraLarge ?? media.coverImage?.large ?? null,
    heroImage: media.bannerImage ?? media.coverImage?.extraLarge ?? null,
    season: media.season ?? null,
    seasonYear: media.seasonYear ?? null,
    score: media.averageScore ?? null,
    studios: compact(media.studios?.nodes).map((studio) => studio.name),
    tags: compact(media.tags)
      .filter((tag) => !tag.isAdult)
      .map((tag) => tag.name),
    synonyms: compact(media.synonyms),
    links: compact(media.externalLinks).flatMap((link) =>
      link.url ? [{ site: link.site, url: link.url, type: link.type }] : [],
    ),
    trailerUrl:
      media.trailer?.id && media.trailer.site === "youtube"
        ? `https://youtube.com/watch?v=${media.trailer.id}`
        : null,
    nextEpisode: next
      ? { airingAt: next.airingAt, episode: next.episode }
      : null,
    releaseDate: yearMonth(startDate),
    endDate: yearMonth(endDate),
    relations: compact(media.relations?.edges).flatMap((edge): AnimeRelation[] =>
      edge.node
        ? [
            {
              ...toSummary(edge.node),
              relationType: edge.relationType ?? null,
              mediaType: edge.node.type ?? null,
            },
          ]
        : [],
    ),
    characters: compact(media.characters?.edges).flatMap((edge): Character[] =>
      edge.node
        ? [
            {
              id: edge.id ?? edge.node.id,
              role: edge.role ?? null,
              name: edge.node.name?.full ?? "Unknown",
              image: edge.node.image?.large ?? null,
            },
          ]
        : [],
    ),
    recommendations: toSummaries(
      compact(media.recommendations?.nodes).map(
        (node) => node.mediaRecommendation,
      ),
    ),
  };
}

export type AnimeDetail = ReturnType<typeof toAnimeDetail>;
