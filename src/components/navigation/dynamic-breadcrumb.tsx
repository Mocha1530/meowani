"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { routes } from "@/lib/routes";
import { TitleSlug } from "@/utils/formatter";

interface Crumb {
  label: string;
  href?: string;
}

const capitalize = (word: string) =>
  word.charAt(0).toUpperCase() + word.slice(1);

const titleFromSlug = (slug: string) => {
  try {
    return new TitleSlug(slug).toTitle().title;
  } catch {
    return slug;
  }
};

function toCrumbs(pathname: string): Crumb[] {
  const parts = pathname.split("/").filter(Boolean);
  const [root, kind, slug, episode] = parts;

  if (!root) return [{ label: "Home" }];
  if (root === "library" && (kind === "anime" || kind === "watch") && slug) {
    return [
      { label: "Library", href: routes.library },
      { label: titleFromSlug(slug), href: routes.anime(slug) },
      ...(episode ? [{ label: "Where to watch" }] : []),
    ];
  }
  return parts.map((part, i) => ({
    label: capitalize(part),
    href: `/${parts.slice(0, i + 1).join("/")}`,
  }));
}

export default function DynamicBreadcrumb() {
  const crumbs = toCrumbs(usePathname());

  return (
    <Breadcrumb>
      <BreadcrumbList className="flex-nowrap">
        {crumbs.map(({ label, href }, i) => (
          <Fragment key={label + href}>
            {i === crumbs.length - 1 ? (
              <BreadcrumbItem className="max-w-[20ch]">
                <BreadcrumbPage className="truncate">{label}</BreadcrumbPage>
              </BreadcrumbItem>
            ) : (
              <>
                <BreadcrumbItem className="hidden max-w-[20ch] md:block">
                  <BreadcrumbLink asChild>
                    <Link className="block truncate" href={href!}>
                      {label}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
              </>
            )}
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
