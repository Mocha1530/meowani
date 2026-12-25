/**
 * The pieces of a Discord component embed, a subset of Components V2.
 * https://docs.discord.com/developers/link-previews/component-embeds
 */
import { siteConfig } from "@/config/site";

/** Discord rejects a bigger payload. */
export const MAX_BYTES = 3000;

export const absolute = (path: string) => new URL(path, siteConfig.url).href;

/** Stops titles from being read as Discord markdown. */
export const escape = (value: string) => value.replace(/[\\*_~`|>#[\]]/g, "\\$&");

export const text = (content: string) => ({ type: 10, content });
export const separator = () => ({ type: 14 });
export const gallery = (url: string) => ({
  type: 12,
  items: [{ media: { url } }],
});

export const section = (content: string, image: string | null) => image ? {
  type: 9,
  components: [text(content)],
  accessory: { type: 11, media: { url: image } },
} : text(content);

export const buttons = (...links: ([label: string, url: string] | false)[]) => ({
  type: 1,
  components: links
    .filter((link) => !!link)
    .map(([label, url]) => ({ type: 2, style: 5, label, url })),
});

export const container = (components: object[]) => ({
  component: {
    type: 17,
    accent_color: parseInt(siteConfig.themeColor.slice(1), 16),
    components,
  },
});

export type ComponentEmbed = ReturnType<typeof container>;

