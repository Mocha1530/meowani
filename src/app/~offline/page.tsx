import type { Metadata } from "next";

import { StatusScreen } from "@/components/shared/status-screen";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false },
};

/** Served by the service worker when a page can't be fetched. */
export default function OfflinePage() {
  return (
    <StatusScreen
      code="Offline"
      title="You're offline"
      message="Check your connection, then reload this page."
    />
  );
}
