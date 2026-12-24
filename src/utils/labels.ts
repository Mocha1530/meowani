/**
 * Display text for AniList enum values. Data keeps the raw enum (so links and
 * comparisons work); these turn it into text at render time only.
 */
const LABELS: Record<string, string> = {
  RELEASING: "Ongoing",
  NOT_YET_RELEASED: "Upcoming",
  TV_SHORT: "Short",
  ONE_SHOT: "One Shot",
  MOVIE: "Movie",
  SPECIAL: "Special",
  MUSIC: "Music",
  MANGA: "Manga",
  NOVEL: "Novel",
  ALTERNATIVE: "Alt",
};

const ACRONYMS = new Set(["TV", "OVA", "ONA"]);

export function formatEnum(value: string): string {
  if (LABELS[value]) return LABELS[value];
  if (ACRONYMS.has(value)) return value;
  return value
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
}
