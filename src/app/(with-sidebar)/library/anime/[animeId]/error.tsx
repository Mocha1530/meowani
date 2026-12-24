"use client";

import { RouteError, type RouteErrorProps } from "@/components/shared/route-error";

export default function AnimeError(props: RouteErrorProps) {
  return <RouteError {...props} title="Anime info unavailable" />;
}
