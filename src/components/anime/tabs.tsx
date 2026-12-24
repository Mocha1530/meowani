"use client";

import { Characters } from "@/components/anime/characters";
import { Overview } from "@/components/anime/overview";
import { Relations } from "@/components/anime/relations";
import { PAGE_X } from "@/components/shared/layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/shadcn/utils";
import type { AnimeDetail } from "@/utils/mapper";

const TRIGGER =
  "px-3.5 text-xs font-semibold data-active:bg-primary data-active:text-primary-foreground sm:px-6 sm:text-sm dark:data-active:bg-primary dark:data-active:text-primary-foreground";

export function AnimeTabs({ anime }: { anime: AnimeDetail }) {
  const tabs = [
    { value: "overview", label: "Overview", content: <Overview anime={anime} /> },
    {
      value: "relations",
      label: "Relations",
      content: <Relations items={anime.relations} />,
    },
    {
      value: "characters",
      label: "Characters",
      content: <Characters items={anime.characters} />,
    },
  ];

  return (
    <Tabs defaultValue="overview" className={cn("gap-4 sm:gap-6", PAGE_X)}>
      <TabsList className="h-10 w-fit gap-0.5 border bg-white/3 p-1 group-data-horizontal/tabs:h-10">
        {tabs.map(({ value, label }) => (
          <TabsTrigger key={value} value={value} className={TRIGGER}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map(({ value, content }) => (
        <TabsContent key={value} value={value}>
          {content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
