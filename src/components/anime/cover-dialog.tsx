import Image from "next/image";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getShimmerDataURL } from "@/utils/placeholder";

/** Cover thumbnail that opens the full-size image. */
export function CoverDialog({
  image,
  fullImage,
  title,
  color,
}: {
  image: string | null;
  fullImage: string | null;
  title: string;
  color: string | null;
}) {
  const shimmer = getShimmerDataURL(color || "#8bdfea");
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`View the full cover of ${title}`}
        className="relative h-[245px] w-[170px] shrink-0 cursor-zoom-in overflow-hidden rounded-xl sm:h-[270px] sm:w-[180px] md:h-[300px] md:w-[200px]"
      >
        <Image
          src={image || shimmer}
          alt=""
          placeholder="blur"
          blurDataURL={shimmer}
          fill
          sizes="200px"
          loading="eager"
          className="object-cover"
        />
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="w-max max-w-[90vw] sm:max-w-[90vw] border-none bg-transparent p-0 shadow-none ring-0">
        <DialogTitle className="sr-only">{title} cover</DialogTitle>
        <DialogDescription className="sr-only">
          Full-size cover image
        </DialogDescription>
        <DialogClose aria-label="Close cover" className="cursor-zoom-out">
          <Image
            src={fullImage || image || shimmer}
            alt={`${title} cover`}
            placeholder="blur"
            blurDataURL={shimmer}
            width={800}
            height={1200}
            sizes="90vw"
            className="h-auto w-[min(90vh,58vh)] rounded-xl"
          />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
