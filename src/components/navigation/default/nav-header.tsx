"use client";

import Image from "next/image";
import Link from "next/link";

import { useCloseSidebar } from "@/components/navigation/default/use-close-sidebar";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { siteConfig } from "@/config/site";
import { routes } from "@/lib/routes";

export function NavHeader() {
  const close = useCloseSidebar();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="hover:bg-transparent active:bg-transparent"
          asChild
        >
          <Link href={routes.home} onClick={close}>
            <Image
              src="/assets/logo/logo-1.svg"
              alt=""
              width={32}
              height={32}
              className="size-8 object-cover"
            />
            <span className="truncate text-xl font-extrabold">
              {siteConfig.name}
            </span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
