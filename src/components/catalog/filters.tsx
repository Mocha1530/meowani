"use client";

import { SearchIcon, SlidersVerticalIcon, Trash2Icon } from "lucide-react";
// import { debounce } from "nuqs";
import * as React from "react";

import { PAGE_X } from "@/components/shared/layout";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/shadcn/utils";
import { rangeFilters, selectFilters } from "./filter-config";
import { FilterSelect } from "./filter-select";
import { useDraft } from "./use-draft";
import { useFilters } from "./use-filters";

/** Write the URL only after a pause in typing. */
// const TYPING = { limitUrlUpdates: debounce(350) };

function RangeInput({
  label, 
  value, 
  onCommit, 
  ...props
}: {
  label: string;
  placeholder: string;
  min: number;
  value: string;
  onCommit: (value: string) => void;
}) {
  const { inputProps } = useDraft(value, onCommit);
  return (
    <label className="flex min-w-0 flex-col">
      <span className="py-1.5 text-xs font-bold text-muted-foreground">
        {label}
      </span>
      <Input type="number" inputMode="numeric" {...props} {...inputProps} />
    </label>
  )
}

export function CatalogFilters() {
  const [filters, setFilters] = useFilters();

  // Everything except the search box lives in the collapsible panel.
  const active = Object.entries(filters).filter(
    ([key, value]) => key !== "q" && value.length > 0,
  ).length;
  const [open, setOpen] = React.useState(active > 0);
  const search = useDraft(filters.q, (q) => setFilters({ q: q || null}));

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className={cn("flex w-full shrink-0 flex-col gap-2", PAGE_X)}
    >
      <div className="flex w-full gap-2">
        <InputGroup className="h-10 flex-1">
          <InputGroupInput
            type="search"
            aria-label="Search anime"
            placeholder="Search for anime, movies..."
            // value={filters.q}
            // onChange={(e) => setFilters({ q: e.target.value || null })}
            {...search.inputProps}
          />
          <InputGroupAddon align="inline-start">
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <CollapsibleTrigger asChild>
          <Button className="h-10" aria-label={`Filters (${active} active)`}>
            <SlidersVerticalIcon />
            <span className="hidden sm:inline">Filters</span>
            {active > 0 && <span className="tabular-nums">{active}</span>}
          </Button>
        </CollapsibleTrigger>
        <Button
          variant="outline"
          className="size-10"
          aria-label="Clear search and filters"
          // disabled={!active && !filters.q}
          // onClick={() => setFilters(null)}
          disabled={!active && !search.inputProps.value}
          onClick={() => {
            search.reset();
            setFilters(null);
          }}
        >
          <Trash2Icon />
        </Button>
      </div>

      <CollapsibleContent>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-6">
          {selectFilters.map((config) => (
            <FilterSelect
              key={config.key}
              config={config}
              value={filters[config.key]}
              onChange={(value) => setFilters({ [config.key]: value })}
            />
          ))}
          {rangeFilters.map(({ key, label, placeholder, min }) => (
            {/*
              <label key={key} className="flex min-w-0 flex-col">
              <span className="py-1.5 text-xs font-bold text-muted-foreground">
                {label}
              </span>
              <Input
                type="number"
                inputMode="numeric"
                min={min}
                placeholder={placeholder}
                value={filters[key]}
                onChange={(e) =>
                  setFilters({ [key]: e.target.value || null })
                }
              />
            </label>
            */}
            <RangeInput 
              key={key}
              label={label}
              placeholder={placeholder}
              min={min}
              value={filters[key]}
              onCommit={(value) => setFilters({ [key]: value || null })}
            />
          ))}
        </div>
        {filters.studio && (
          <p className="mt-2 text-xs text-muted-foreground">
            AniList can only sort a studio&apos;s titles, so other filters are
            ignored while a studio is selected.
          </p>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}
