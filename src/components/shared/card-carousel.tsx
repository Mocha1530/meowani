"use client";

import * as React from "react";

import { CARD_SLIDE } from "@/components/shared/layout";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/shadcn/utils";

/** Draggable row of cards with previous/next controls. */
export function CardCarousel<T>({
  items,
  getKey,
  children,
  className,
}: {
  items: T[];
  getKey: (item: T) => React.Key;
  children: (item: T) => React.ReactNode;
  /** Gutter classes for the track and the controls. */
  className?: string;
}) {
  return (
    <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
      <CarouselContent className={cn("min-w-0", className)}>
        {items.map((item) => (
          <CarouselItem key={getKey(item)} className={CARD_SLIDE}>
            {children(item)}
          </CarouselItem>
        ))}
      </CarouselContent>
      {items.length > 3 && (
        <div className={cn("mt-4 flex justify-end gap-2", className)}>
          <CarouselPrevious className="static translate-y-0" />
          <CarouselNext className="static translate-y-0" />
        </div>
      )}
    </Carousel>
  );
}
