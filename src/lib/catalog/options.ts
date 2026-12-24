import {
  formatEnums,
  genreEnums,
  seasonEnums,
  sortEnums,
  statusEnums,
  studioEnums,
  tagEnums,
  yearEnums,
} from "@/constants/anilist/enums";

export interface Option {
  label: string;
  value: string;
}

const same = (values: readonly string[]): Option[] =>
  values.map((value) => ({ label: value, value }));

const named = (
  items: readonly { normal: string; query: string }[],
): Option[] => items.map((i) => ({ label: i.normal, value: i.query }));

export const catalogOptions = {
  genres: same(genreEnums),
  tags: same(tagEnums.filter((t) => !t.isAdult).map((t) => t.name)),
  formats: named(formatEnums),
  year: same(yearEnums),
  season: named(seasonEnums),
  status: named(statusEnums),
  sort: named(sortEnums),
  studio: studioEnums.map((s) => ({ label: s.name, value: String(s.id) })),
};
