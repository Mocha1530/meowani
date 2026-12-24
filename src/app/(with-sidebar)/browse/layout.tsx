import { Suspense } from "react";

import { CatalogSkeleton } from "@/components/catalog/skeleton";
import { pageMetadata } from "@/lib/metadata";
import Providers from "./providers";

export const metadata = pageMetadata({
  title: "Browse Anime",
  description:
    "Browse and filter thousands of anime series by genres, tags, year, season, and more.",
  path: "/browse",
});

export default function BrowseLayout({ children }: LayoutProps<"/browse">) {
  return (
    <Providers>
      <Suspense fallback={<CatalogSkeleton />}>{children}</Suspense>
    </Providers>
  );
}
