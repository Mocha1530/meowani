import { anilistRequest } from "@/lib/anilist/client";
import { randomMedia } from "@/constants/anilist/queries";
import { TitleSlug } from "@/utils/formatter";

const POOL = 5000;

interface RandomData {
  Page: {
    media: {
      id: number;
      title: { romaji: string | null; english: string | null };
    }[];
  };
}

export async function getRandomAnime(): Promise<string | null> {
  try {
    let range = POOL;
    while (range >= 1) {
      const position = 1 + Math.floor(Math.random() * range);
      const data = await anilistRequest<RandomData>(randomMedia, { page: position });
      const media = data.Page.media[0];
      
      if (media) {
        const title = media.title.english || media.title.romaji || "No Title";
        return `${TitleSlug.fromTitle(title, media.id)}`;
      }
      range = Math.floor((position - 1) / 2);
    }
    return null;
  } catch (error) {
    console.error("[RandomAnime] error:", error);
    return null;
  }
}