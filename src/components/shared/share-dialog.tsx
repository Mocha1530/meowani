import { ExternalLinkIcon } from "lucide-react";

import { SocialSharing } from "@/components/shared/social-sharing";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/** Wrap any button to make it open the share sheet for a page. */
export function ShareDialog({
  title,
  url,
  children,
}: {
  title: string;
  url: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="gap-0 p-0">
        <DialogHeader className="border-b px-5 pt-5 pb-4">
          <DialogTitle className="flex items-center gap-2.5 text-base font-bold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10">
              <ExternalLinkIcon className="size-4 text-foreground/70" />
            </span>
            Share
          </DialogTitle>
          <DialogDescription className="sr-only">
            Share this page to another platform
          </DialogDescription>
        </DialogHeader>
        <SocialSharing title={title} url={url} />
      </DialogContent>
    </Dialog>
  );
}
