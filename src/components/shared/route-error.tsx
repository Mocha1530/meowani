"use client";

import { useEffect } from "react";

import { PageScroll } from "@/components/shared/page-scroll";
import { ErrorState } from "@/components/shared/states";

/** Props Next.js passes to every `error.tsx`. */
export interface RouteErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

/** The body of a segment's `error.tsx`: message plus a working retry. */
export function RouteError({
  error,
  unstable_retry,
  title,
}: RouteErrorProps & { title: string }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageScroll>
      <div className="px-4 pt-6 md:px-12 md:pt-20">
        <ErrorState
          title={title}
          message="This is usually temporary."
          onRetry={unstable_retry}
        />
      </div>
    </PageScroll>
  );
}
