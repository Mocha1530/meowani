import { CompassIcon, LibraryIcon, SearchIcon } from "lucide-react";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";

import { PageScroll } from "@/components/shared/page-scroll";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { siteConfig } from "@/config/site";
import { pageIcons } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export const metadata = { 
  alternates: { canonical: "/" },
  icons: pageIcons("/library"),
};

export default function HomePage() {
  return (
    <PageScroll>
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center">
        <Image
          src="/assets/logo/logo-1.svg"
          alt=""
          width={96}
          height={96}
          loading="eager"
        />
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="text-balance text-muted-foreground">
            Find your next anime: what&apos;s trending, what&apos;s airing this
            season, and everything before it.
          </p>
        </div>

        {/* A real GET form: works before JavaScript loads. */}
        <Form action={routes.browse()} className="flex w-full gap-2">
          <InputGroup className="h-11 flex-1">
            <InputGroupInput
              type="search"
              name="q"
              aria-label="Search anime"
              placeholder="Search for anime, movies..."
            />
            <InputGroupAddon align="inline-start">
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>
          <Button type="submit" className="h-11 px-4">
            Search
          </Button>
        </Form>

        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" variant="secondary" asChild>
            <Link href={routes.library}>
              <LibraryIcon />
              Library
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href={routes.browse()}>
              <CompassIcon />
              Browse all
            </Link>
          </Button>
        </div>
      </div>
    </PageScroll>
  );
}
