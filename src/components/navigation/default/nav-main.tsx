"use client";

import { CompassIcon, LibraryIcon, ShuffleIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useTransition } from "react";
import { toast } from "sonner";

// import { getRandomAnime } from "@/app/(with-sidebar)/actions";
import { useCloseSidebar } from "@/components/navigation/default/use-close-sidebar";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { routes } from "@/lib/routes";

const LINKS = [
  { title: "Library", href: routes.library, icon: LibraryIcon },
  { title: "Browse", href: routes.browse(), icon: CompassIcon },
];

function Links({ pathname }: { pathname?: string }) {
  const close = useCloseSidebar();
  return LINKS.map(({ title, href, icon: Icon }) => (
    <SidebarMenuItem key={href}>
      <SidebarMenuButton
        tooltip={title}
        isActive={pathname?.startsWith(href)}
        asChild
      >
        <Link href={href} onClick={close}>
          <Icon />
          {title}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  ));
}

// The pathname is request data on dynamic routes, so it needs a boundary.
const ActiveLinks = () => <Links pathname={usePathname()} />;

export function NavMain() {
  const router = useRouter();
  const close = useCloseSidebar();
  const [isPending, startTransition] = useTransition();

  const openRandom = () =>
    startTransition(async () => {
      const slug: string | null = await fetch(`/~/random`).then((response) => response.json()).then((body) => body.slug).catch(() => null);
      if (!slug) {
        toast.error("Couldn't pick a random anime. Try again.");
        return;
      }
      close();
      router.push(routes.anime(slug));
    });

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Menu</SidebarGroupLabel>
      <SidebarMenu>
        <Suspense fallback={<Links />}>
          <ActiveLinks />
        </Suspense>
        <SidebarMenuItem>
          <SidebarMenuButton
            tooltip="Random"
            onClick={openRandom}
            disabled={isPending}
          >
            {isPending ? <Spinner /> : <ShuffleIcon />}
            Random
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
