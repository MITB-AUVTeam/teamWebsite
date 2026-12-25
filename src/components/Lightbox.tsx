import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";

interface LightboxProps {
  images: GalleryItem[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

const control = "flex h-12 w-12 items-center justify-center text-white transition-colors duration-200 hover:bg-white/15 -outline-offset-2";

/** One photograph at a time. Arrow keys, swipes or the buttons browse; Escape closes and focus returns to the tile. */
export function Lightbox({ images, index, onChange }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const image = index === null ? undefined : images[index];
  const open = !!image;

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.current?.close();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const step = (d: number) => index !== null && onChange((index + d + images.length) % images.length);

  return (
    <dialog
      ref={dialog}
      aria-label={image?.alt ?? "Photograph"}
      onCancel={(e) => {
        e.preventDefault();
        onChange(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
      className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-transparent text-white"
    >
      {image && index !== null && (
        <div className="pointer-events-none flex h-full flex-col p-3 md:p-6">
          <div className="pointer-events-auto flex items-center justify-between">
            <p aria-live="polite" className="data pl-2">{index + 1} / {images.length}</p>
            <button type="button" onClick={() => onChange(null)} aria-label="Close" className={control}>
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center py-3">
            <img key={image.src} src={image.src} alt={image.alt} className="swap pointer-events-auto max-h-full max-w-full object-contain" />
          </div>
          <div className="pointer-events-auto flex items-center justify-between gap-4">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className={control}>
              <ChevronLeft aria-hidden="true" className="h-6 w-6" />
            </button>
            <p className="text-center">{image.alt}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className={control}>
              <ChevronRight aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
