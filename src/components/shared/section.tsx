import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";

import { PAGE_X } from "@/components/shared/layout";
import { cn } from "@/lib/shadcn/utils";

/** Titled page section with an optional "View all" link. */
export function Section({
  title,
  href,
  className,
  children,
}: {
  title: React.ReactNode;
  href?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("w-full min-w-0 pb-4 md:pb-6", className)}>
      <div className={cn("mb-4 flex items-center gap-3", PAGE_X)}>
        <span className="h-6 w-0.75 rounded-full bg-primary-foreground shadow-[0_0_12px_rgba(255,255,255,0.6)] md:h-8 md:w-1" />
        <h2 className="text-xl font-bold tracking-tight md:text-2xl">{title}</h2>
        {href && (
          <Link
            href={href}
            className="ml-auto flex items-center gap-1 rounded-md py-1 text-xs font-medium tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            View all
            <ChevronRightIcon className="size-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
