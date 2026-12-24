"use client";

import Link from "next/link";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CHIP =
  "h-auto bg-white/5 px-2.5 py-0.5 text-[11px] font-normal whitespace-normal text-foreground/70";

export interface Chip {
  label: string;
  href?: string;
  external?: boolean;
}

/** A labelled group of badges; long lists collapse behind "+N more". */
export function ChipList({
  title,
  icon,
  items,
  limit,
}: {
  title: string;
  icon?: React.ReactNode;
  items: Chip[];
  limit?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = limit && !expanded ? items.slice(0, limit) : items;

  return (
    <div>
      <h3 className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
        {icon}
        {title}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {visible.map(({ label, href, external }) => (
          <Badge
            key={`${label}-${href}`}
            variant="outline"
            className={CHIP}
            asChild={!!href}
          >
            {href ? (
              <Link
                href={href}
                {...(external && { target: "_blank", rel: "noreferrer" })}
              >
                {label}
              </Link>
            ) : (
              label
            )}
          </Badge>
        ))}
        {!items.length && (
          <span className="text-xs text-muted-foreground">No data</span>
        )}
      </div>
      {!!limit && items.length > limit && (
        <Button
          variant="ghost"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-2 size-fit p-0 text-[11px] font-medium tracking-widest text-muted-foreground uppercase"
        >
          {expanded ? "Show less" : `+${items.length - limit} more`}
        </Button>
      )}
    </div>
  );
}
