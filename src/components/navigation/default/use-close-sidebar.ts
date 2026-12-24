"use client";

import { useSidebar } from "@/components/ui/sidebar";

/** Call on link clicks so the mobile drawer doesn't cover the new page. */
export function useCloseSidebar() {
  const { setOpenMobile } = useSidebar();
  return () => setOpenMobile(false);
}
