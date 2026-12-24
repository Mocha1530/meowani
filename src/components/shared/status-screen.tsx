import { HomeIcon, LibraryIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { routes } from "@/lib/routes";

/** Centered full-height message for 404, 500 and offline screens. */
export function StatusScreen({
  code,
  title,
  message,
  children,
}: {
  code: string;
  title: string;
  message: string;
  /** Actions shown before the home and library links. */
  children?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-bold tracking-tighter text-primary sm:text-8xl">
        {code}
      </p>
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">{message}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {children}
        <Button size="lg" variant="outline" asChild>
          <Link href={routes.home}>
            <HomeIcon />
            Home
          </Link>
        </Button>
        <Button size="lg" asChild>
          <Link href={routes.library}>
            <LibraryIcon />
            Library
          </Link>
        </Button>
      </div>
    </div>
  );
}
