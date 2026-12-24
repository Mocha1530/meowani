"use client";

import { useQueryStates } from "nuqs";

import { filterParsers } from "@/lib/catalog/filters";

/** Catalog filters, read from and written to the URL. */
export const useFilters = () =>
  useQueryStates(filterParsers, { history: "replace" });
