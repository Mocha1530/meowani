"use client";

import { useEffect } from "react";

import type { RouteErrorProps } from "@/components/shared/route-error";
import { StatusScreen } from "@/components/shared/status-screen";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, unstable_retry }: RouteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      code="500"
      title="Something went wrong"
      message="The page failed to load."
    >
      <Button size="lg" variant="secondary" onClick={unstable_retry}>
        Try again
      </Button>
    </StatusScreen>
  );
}
