import gpl from "graphql-tag";

/**
 * Shared field selections used across constants/anilist/queries.ts.
 * A change to what a title, cover image, or date looks like in the app
 * happens here once instead of in every query that fetches one.
 */

export const titleFields = gpl`
  fragment TitleFields on MediaTitle {
    romaji
    english
    native
    userPreferred
  }
`;

export const coverImageFields = gpl`
  fragment CoverImageFields on MediaCoverImage {
    large
    extraLarge
    color
  }
`;

export const dateFields = gpl`
  fragment DateFields on FuzzyDate {
    year
    month
    day
  }
`;

export const pageInfoFields = gpl`
  fragment PageInfoFields on PageInfo {
    total
    perPage
    currentPage
    lastPage
    hasNextPage
  }
`;

export const nextAiringEpisodeFields = gpl`
  fragment NextAiringEpisodeFields on AiringSchedule {
    airingAt
    timeUntilAiring
    episode
  }
`;

export const trailerFields = gpl`
  fragment TrailerFields on MediaTrailer {
    id
    site
    thumbnail
  }
`;

/**
 * The field set every carousel/catalog card needs. Used as-is by
 * top100anime, popular, and seasonal, and extended with a few extra fields
 * by trending and animeInfo.
 *
 * Not used by advancedsearch/advancedstudio/schedule — those request
 * `status(version: 2)`, a different call to the same field name, which
 * can't coexist in one selection set with this fragment's plain `status`.
 * Those three reuse the smaller fragments above individually instead.
 */
export const mediaListItem = gpl`
  fragment MediaListItem on Media {
    id
    idMal
    title {
      ...TitleFields
    }
    coverImage {
      ...CoverImageFields
    }
    episodes
    status
    duration
    genres
    season
    format
    averageScore
    popularity
    nextAiringEpisode {
      ...NextAiringEpisodeFields
    }
    seasonYear
    startDate {
      ...DateFields
    }
    endDate {
      ...DateFields
    }
  }
  ${titleFields}
  ${coverImageFields}
  ${dateFields}
  ${nextAiringEpisodeFields}
`;
