/**
 * The catalog's filter model. The URL *is* the state: each key below is a query
 * param, parsed the same way on the server and the client.
 *
 * To add a filter: add a parser here, its options in ./options, a control in
 * components/catalog/filter-config, and its variable in ./variables.
 */
import {
  createLoader,
  createSerializer,
  parseAsArrayOf,
  parseAsInteger,
  parseAsString,
  type inferParserType,
} from "nuqs/server";

const text = parseAsString.withDefault("");
const list = parseAsArrayOf(parseAsString).withDefault([]);

export const filterParsers = {
  q: text,
  genres: list,
  tags: list,
  formats: list,
  year: text,
  season: text,
  status: text,
  sort: text,
  studio: text,
  minDuration: text,
  maxDuration: text,
  minEpisodes: text,
  maxEpisodes: text,
};

export type Filters = inferParserType<typeof filterParsers>;

export const loadFilters = createLoader(filterParsers);

export const serializeFilters = createSerializer({
  ...filterParsers,
  page: parseAsInteger,
});
