"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { SearchIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { InputGroupAddon } from "@/components/ui/input-group";
import {
  VirtualizedComboboxList,
  type Virtualizer,
} from "@/components/ui/virtualized-list";
import type { Option } from "@/lib/catalog/options";
import type { SelectConfig } from "./filter-config";

/**
 * A searchable single or multi select. It works on option *values* (what the
 * URL holds) and translates to option objects for the combobox internally.
 */
export function FilterSelect({
  config,
  value,
  onChange,
}: {
  config: SelectConfig;
  value: string | string[];
  onChange: (value: string | string[] | null) => void;
}) {
  const { label, options, virtualized, multiple } = config;
  const virtualizerRef = React.useRef<Virtualizer | null>(null);

  const find = (v: string) => options.find((o) => o.value === v);
  const selected = Array.isArray(value)
    ? value.flatMap((v) => find(v) ?? [])
    : (find(value) ?? null);
  const summary = Array.isArray(selected)
    ? selected.map((o) => o.label).join(", ")
    : selected?.label;

  return (
    <Combobox
      items={options}
      value={selected}
      multiple={multiple}
      virtualized={virtualized}
      autoHighlight
      onValueChange={(next: Option | Option[] | null) =>
        onChange(
          Array.isArray(next) ? next.map((o) => o.value) : (next?.value ?? null),
        )
      }
      onItemHighlighted={(item, { reason, index }) => {
        const virtualizer = virtualizerRef.current;
        if (!item || !virtualizer) return;
        const isStart = index === 0;
        const isEnd = index === virtualizer.options.count - 1;
        if (reason === "none" || (reason === "keyboard" && (isStart || isEnd))) {
          queueMicrotask(() =>
            virtualizer.scrollToIndex(index, {
              align: isEnd ? "start" : "end",
            }),
          );
        }
      }}
    >
      <div className="flex min-w-0 flex-col">
        <ComboboxPrimitive.Label className="py-1.5 text-xs font-bold text-muted-foreground">
          {label}
        </ComboboxPrimitive.Label>
        <ComboboxTrigger
          render={
            <Button variant="outline" className="justify-between font-normal" />
          }
        >
          <span className="w-full truncate text-start">{summary || "Any"}</span>
        </ComboboxTrigger>
      </div>
      <ComboboxContent>
        <ComboboxInput showTrigger={false} placeholder="Search" showClear>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxEmpty className="p-5">No results found.</ComboboxEmpty>
        <ComboboxList>
          {virtualized ? (
            <VirtualizedComboboxList
              overscan={5}
              virtualizerRef={virtualizerRef}
            />
          ) : (
            (item: Option) => (
              <ComboboxItem key={item.value} value={item}>
                <span className="truncate">{item.label}</span>
              </ComboboxItem>
            )
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
