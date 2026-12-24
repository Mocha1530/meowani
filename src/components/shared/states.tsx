import { TriangleAlertIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/shadcn/utils";

const BOX =
  "flex min-h-50 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-muted-foreground/25 bg-muted/20 p-6 text-center md:min-h-70";

export function EmptyState({
  message,
  children,
  className,
}: {
  message: string;
  /** Optional action, such as a link elsewhere. */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(BOX, className)}>
      <p className="text-sm text-muted-foreground">{message}</p>
      {children}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  className,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div role="alert" className={cn(BOX, className)}>
      <TriangleAlertIcon className="size-6 text-amber-500" />
      <p className="font-medium">{title}</p>
      {message && <p className="text-sm text-muted-foreground">{message}</p>}
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
