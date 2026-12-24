import { EndOfContent } from "@/components/shared/end-of-content";
import { Footer } from "@/components/shared/footer";
import { cn } from "@/lib/shadcn/utils";

/** The scrolling column every page lives in, closed by the footer. */
export function PageScroll({
  className,
  children,
  end = false,
}: {
  className?: string;
  children: React.ReactNode;
  /** Show the "End" marker above the footer. */
  end?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex max-h-dvh min-w-0 flex-1 shrink flex-col gap-5 overflow-x-hidden overflow-y-auto sm:gap-7",
        className,
      )}
    >
      {children}
      {end && <EndOfContent />}
      <Footer className="mt-auto" />
    </div>
  );
}
