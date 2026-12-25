import { cn } from "@/lib/utils";
import { photo } from "@/lib/photos";

interface PhotoProps {
  /** File name in src/assets/site, without the width. */
  name: string;
  alt: string;
  /** Width / height of the frame; reserved before the file arrives. */
  ratio: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

/** The site's one way to show a photograph: a square-cornered frame, responsive sizes, no overlay. */
export function Photo({ name, alt, ratio, sizes = "100vw", priority, className, imgClassName }: PhotoProps) {
  return (
    <div className={cn("frame bg-plate", className)} style={{ aspectRatio: ratio }}>
      <img
        {...photo(name)}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}
