"use client";

import Autoplay from "embla-carousel-autoplay";
import { InfoIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { ErrorState } from "@/components/shared/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { routes } from "@/lib/routes";
import type { AnimeSummary } from "@/utils/mapper";
import { getShimmerDataURL } from "@/utils/placeholder";

const FRAME = "relative aspect-square sm:aspect-video lg:aspect-21/9";
const FADE =
  "absolute inset-0 bg-linear-to-t from-background from-10% via-background/70 via-45% to-transparent";

/** AniList descriptions contain markup; the teaser shows plain text. */
const plain = (html: string) => html.replace(/<[^>]*>/g, " ");

export function Spotlight({ items }: { items: AnimeSummary[] }) {
  // One plugin instance per mount; hovering or focusing pauses it.
  const [autoplay] = useState(() =>
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    }),
  );

  if (!items.length) return <SpotlightUnavailable />;

  return (
    <Carousel
      plugins={[autoplay]}
      opts={{ loop: true }}
      aria-label="Spotlight"
      className="shrink-0"
    >
      <CarouselContent className="-ml-0">
        {items.map((item, index) => {
          const shimmer = getShimmerDataURL(item.color || "#8bdfea");
          return (
            <CarouselItem key={item.id} className="pl-0">
              <div className={FRAME}>
                <Image
                  src={item.banner || item.image || shimmer}
                  alt=""
                  placeholder="blur"
                  blurDataURL={shimmer}
                  fill
                  sizes="100vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className="object-cover object-center"
                />
                <div className={FADE} />
                <div className="absolute inset-x-0 bottom-0 flex max-w-3xl flex-col items-start gap-3 px-4 pb-4 md:px-10 md:pb-10">
                  <Badge className="bg-primary text-primary-foreground">
                    #{index + 1} Spotlight
                  </Badge>
                  <h2 className="line-clamp-2 text-xl font-bold drop-shadow-lg md:text-3xl">
                    {item.title}
                  </h2>
                  {item.description && (
                    <p className="hidden text-sm text-muted-foreground md:line-clamp-3">
                      {plain(item.description)}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <Button size="lg" asChild>
                      <Link href={routes.anime(item.id)}>
                        <InfoIcon />
                        View details
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <Link
                        href={routes.watch(item.id)}
                        className="backdrop-blur-md"
                      >
                        <PlayIcon />
                        Where to watch
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <div className="absolute right-4 bottom-4 hidden gap-2 sm:flex md:right-10 md:bottom-10">
        <CarouselPrevious className="static translate-y-0 backdrop-blur-sm" />
        <CarouselNext className="static translate-y-0 backdrop-blur-sm" />
      </div>
    </Carousel>
  );
}

export function SpotlightSkeleton() {
  return (
    <div className={`${FRAME} shrink-0`}>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 px-4 pb-4 md:px-10 md:pb-10">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-8 w-2/3 max-w-lg" />
        <Skeleton className="h-10 w-52" />
      </div>
    </div>
  );
}

export function SpotlightUnavailable() {
  return (
    <div className="px-4 pt-20 md:px-12">
      <ErrorState
        title="Spotlight unavailable"
        message="We couldn't load the featured titles. Please check back shortly."
      />
    </div>
  );
}
