import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Fullscreen viewer with prev/next, Escape-to-close and arrow-key navigation. */
export default function Lightbox({ images, index, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onChange((index + dir + images.length) % images.length);
    },
    [index, images.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [open, onChange, step]);

  if (index === null) return null;
  const img = images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[100] flex flex-col bg-navy-deep/95 backdrop-blur-sm"
      onClick={() => onChange(null)}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-8">
        <span className="font-condensed text-sm tracking-[0.25em]">
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChange(null);
          }}
          className="cursor-target grid size-11 place-items-center border border-white/30 transition-colors hover:border-teal-bright hover:bg-teal-bright/20"
          aria-label="Close image viewer"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20">
        <button
          type="button"
          aria-label="Previous image"
          onClick={(e) => {
            e.stopPropagation();
            step(-1);
          }}
          className="cursor-target absolute left-2 z-10 grid size-12 place-items-center bg-navy/80 text-white transition-colors hover:bg-teal sm:left-6"
        >
          <ChevronLeft />
        </button>
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full animate-[lb-in_0.45s_cubic-bezier(0.16,1,0.3,1)] object-contain"
        />
        <button
          type="button"
          aria-label="Next image"
          onClick={(e) => {
            e.stopPropagation();
            step(1);
          }}
          className="cursor-target absolute right-2 z-10 grid size-12 place-items-center bg-navy/80 text-white transition-colors hover:bg-teal sm:right-6"
        >
          <ChevronRight />
        </button>
      </div>
      <p className="px-4 py-4 text-center font-condensed text-sm uppercase tracking-[0.2em] text-white/80">
        {img.caption ?? img.alt}
      </p>
      <style>{`@keyframes lb-in{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
