import gpl from "graphql-tag";

import {
  titleFields,
  coverImageFields,
  dateFields,
  pageInfoFields,
  nextAiringEpisodeFields,
  trailerFields,
  mediaListItem,
} from "./common";

export const randomMedia = gpl`
  query RandomMedia($page: Int) {
    Page(page: $page, perPage: 1) {
      media(sort: SCORE_DESC, type: ANIME, genre_not_in: ["Hentai"]) {
        id
        title {
          ...TitleFields
        }
      }
    }
  }
  ${titleFields}
`;

export const totalPage = gpl`
  query TotalPage {
    Page(page: 1, perPage: 1) {
      pageInfo {
        total
      }
      media(type: ANIME, genre_not_in: ["Hentai"]) {
        id
        title {
          ...TitleFields
        }
      }
    }
  }
  ${titleFields}
`;

export const page = gpl`
  query Page($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(sort: SCORE_DESC, type: ANIME, genre_not_in: ["Hentai"]) {
        id
        title {
          ...TitleFields
        }
      }
    }
  }
  ${titleFields}
`;

export const trending = gpl`
  query Trending($perPage: Int, $page: Int) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        ...PageInfoFields
      }
      media(sort: TRENDING_DESC, type: ANIME, genre_not_in: ["Hentai"]) {
        ...MediaListItem
        description
        bannerImage
        trailer {
          ...TrailerFields
        }
      }
    }
  }
  ${pageInfoFields}
  ${mediaListItem}
  ${trailerFields}
`;

export const top100anime = gpl`
  query Top100Anime($perPage: Int, $page: Int) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        ...PageInfoFields
      }
      media(sort: SCORE_DESC, type: ANIME, genre_not_in: ["Hentai"]) {
        ...MediaListItem
      }
    }
  }
  ${pageInfoFields}
  ${mediaListItem}
`;

export const popular = gpl`
  query Popular($perPage: Int, $page: Int) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        ...PageInfoFields
      }
      media(sort: POPULARITY_DESC, type: ANIME, genre_not_in: ["Hentai"]) {
        ...MediaListItem
      }
    }
  }
  ${pageInfoFields}
  ${mediaListItem}
`;

export const seasonal = gpl`
  query Seasonal($perPage: Int, $page: Int, $season: MediaSeason, $seasonYear: Int) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        ...PageInfoFields
      }
      media(season: $season, seasonYear: $seasonYear, sort: POPULARITY_DESC, type: ANIME, genre_not_in: ["Hentai"]) {
        ...MediaListItem
      }
    }
  }
  ${pageInfoFields}
  ${mediaListItem}
`;

export const animeInfo = gpl`
  query AnimeInfo($id: Int) {
    Media(id: $id) {
      ...MediaListItem
      description
      bannerImage
      synonyms
      externalLinks {
        site
        url
        type
      }
      tags {
        isAdult
        name
      }
      source
      type
      countryOfOrigin
      trailer {
        ...TrailerFields
      }
      studios(isMain: true) {
        nodes {
          id
          name
          siteUrl
        }
      }
      relations {
        edges {
          relationType(version: 2)
          node {
            id
            title {
              ...TitleFields
            }
            format
            coverImage {
              ...CoverImageFields
            }
            episodes
            chapters
            status
            type
          }
        }
      }
      recommendations {
        nodes {
          mediaRecommendation {
            id
            title {
              ...TitleFields
            }
            coverImage {
              ...CoverImageFields
            }
            episodes
            status
            format
            nextAiringEpisode {
              ...NextAiringEpisodeFields
            }
          }
        }
      }
      characters {
        edges {
          id
          role
          node {
            id
            name {
              full
            }
            image {
              large
            }
          }
        }
      }
    }
  }
  ${mediaListItem}
  ${trailerFields}
  ${titleFields}
  ${coverImageFields}
  ${nextAiringEpisodeFields}
`;

export const advancedsearch = gpl`
  query AdvancedSearch(
    $page: Int = 1,
    $id: Int,
    $type: MediaType,
    $search: String,
    $format: [MediaFormat],
    $status: MediaStatus,
    $countryOfOrigin: CountryCode,
    $source: MediaSource,
    $season: MediaSeason,
    $seasonYear: Int,
    $year: String,
    $onList: Boolean,
    $episodesLesser: Int,
    $episodesGreater: Int,
    $durationLesser: Int,
    $durationGreater: Int,
    $genres: [String],
    $tags: [String],
    $sort: [MediaSort] = [POPULARITY_DESC, SCORE_DESC],
  ) {
    Page(page: $page, perPage: 24) {
      pageInfo {
        ...PageInfoFields
      }
      media(
        id: $id,
        type: $type,
        season: $season,
        format_in: $format,
        status: $status,
        countryOfOrigin: $countryOfOrigin,
        source: $source,
        search: $search,
        onList: $onList,
        seasonYear: $seasonYear,
        startDate_like: $year,
        episodes_lesser: $episodesLesser,
        episodes_greater: $episodesGreater,
        duration_lesser: $durationLesser,
        duration_greater: $durationGreater,
        genre_in: $genres,
        genre_not_in: ["Hentai"],
        tag_in: $tags,
        sort: $sort,
      ) {
        id
        idMal
        title {
          ...TitleFields
        }
        coverImage {
          ...CoverImageFields
        }
        bannerImage
        startDate {
          ...DateFields
        }
        endDate {
          ...DateFields
        }
        studios {
          nodes {
            id
            name
          }
        }
        season
        seasonYear
        description
        type
        format
        status(version: 2)
        episodes
        duration
        chapters
        volumes
        genres
        isAdult
        averageScore
        popularity
        nextAiringEpisode {
          ...NextAiringEpisodeFields
        }
      }
    }
  }
  ${pageInfoFields}
  ${titleFields}
  ${coverImageFields}
  ${dateFields}
  ${nextAiringEpisodeFields}
`;

export const advancedstudio = gpl`
  query AdvancedStudioSearch(
    $page: Int = 1,
    $onList: Boolean,
    $sort: [MediaSort] = [POPULARITY_DESC, SCORE_DESC],
    $studioId: Int,
  ) {
    Studio(id: $studioId) {
      name
      media(
        onList: $onList,
        sort: $sort, 
        page: $page, 
        perPage: 24
      ) {
        pageInfo {
          ...PageInfoFields
        }
        nodes {
          id
          idMal
          title {
            ...TitleFields
          }
          coverImage {
            ...CoverImageFields
          }
          bannerImage
          startDate {
            ...DateFields
          }
          endDate {
            ...DateFields
          }
          studios {
            nodes {
              id
              name
            }
          }
          season
          seasonYear
          description
          type
          format
          status(version: 2)
          episodes
          duration
          chapters
          volumes
          genres
          isAdult
          averageScore
          popularity
          nextAiringEpisode {
            ...NextAiringEpisodeFields
          }
        }
      }
    }
  }
  ${pageInfoFields}
  ${titleFields}
  ${coverImageFields}
  ${dateFields}
  ${nextAiringEpisodeFields}
`;

export const schedule = gpl`
  query AiringSchedule($page: Int, $perPage: Int, $from: Int, $to: Int) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        ...PageInfoFields
      }
      airingSchedules(airingAt_greater: $from, airingAt_lesser: $to) {
        episode
        timeUntilAiring
        airingAt
        media {
          id
          title {
            ...TitleFields
          }
          description
          coverImage {
            ...CoverImageFields
          }
          bannerImage
          format
          status(version: 2)
          episodes
          type
          genres
        }
      }
    }
  }
  ${pageInfoFields}
  ${titleFields}
  ${coverImageFields}
`;
