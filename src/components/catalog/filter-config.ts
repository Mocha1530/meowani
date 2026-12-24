import { catalogOptions, type Option } from "@/lib/catalog/options";
import type { Filters } from "@/lib/catalog/filters";

type KeysOf<T> = {
  [K in keyof Filters]: Filters[K] extends T ? K : never;
}[keyof Filters];

export type SelectConfig = {
  label: string;
  options: Option[];
  /** Long lists render only the visible rows. */
  virtualized?: boolean;
} & (
  | { multiple: true; key: KeysOf<string[]> }
  | { multiple?: false; key: KeysOf<string> & keyof typeof catalogOptions }
);

export const selectFilters: SelectConfig[] = [
  { key: "genres", label: "Genres", options: catalogOptions.genres, multiple: true },
  { key: "tags", label: "Tags", options: catalogOptions.tags, multiple: true, virtualized: true },
  { key: "formats", label: "Formats", options: catalogOptions.formats, multiple: true },
  { key: "year", label: "Year", options: catalogOptions.year },
  { key: "season", label: "Season", options: catalogOptions.season },
  { key: "status", label: "Status", options: catalogOptions.status },
  { key: "sort", label: "Sort by", options: catalogOptions.sort },
  { key: "studio", label: "Studio", options: catalogOptions.studio, virtualized: true },
];

export const rangeFilters = [
  { key: "minDuration", label: "Min duration", placeholder: "0", min: 0 },
  { key: "maxDuration", label: "Max duration", placeholder: "Any", min: 0 },
  { key: "minEpisodes", label: "Min episodes", placeholder: "1", min: 1 },
  { key: "maxEpisodes", label: "Max episodes", placeholder: "Any", min: 1 },
] as const;
