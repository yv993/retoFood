"use client";

import SafeImage from "@/components/ui/SafeImage";
import { useCallback, useEffect, useRef, useState } from "react";
import { unsplash, type GALLERY } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import { cn } from "@/lib/cn";
import { CloseIcon, ChevronLeft, ChevronRight } from "@/components/ui/icons";

type GalleryItem = (typeof GALLERY)[number];

/** Accessible, focus-trapped image lightbox. `index === null` → closed. */
export default function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: readonly GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const { t } = useLang();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const [shown, setShown] = useState(false);

  const go = useCallback(
    (dir: number) => {
      if (index === null) return;
      onNavigate((index + dir + images.length) % images.length);
    },
    [index, images.length, onNavigate],
  );

  // Fade in on mount.
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setShown(true));
    return () => {
      cancelAnimationFrame(raf);
      setShown(false);
    };
  }, [open]);

  // Focus trap, scroll lock, keyboard nav.
  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, go, onClose]);

  const current = index !== null ? images[index] : null;
  if (!open || !current) return null;

  const arrow = "btn-line absolute top-1/2 grid w-12 -translate-y-1/2 cursor-pointer place-items-center bg-night/70";
  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className={cn("fade-mount fixed inset-0 z-(--z-lightbox) flex flex-col bg-night/97 p-3 text-milk sm:p-5", shown && "shown")}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 pb-3">
        <p className="text-lg">{current.alt}</p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t("cart.close")} className="btn-line grid w-12 shrink-0 cursor-pointer place-items-center">
          <CloseIcon width={22} height={22} />
        </button>
      </div>
      <div className="relative min-h-0 flex-1">
        <SafeImage key={current.id} src={unsplash(current.id, 1800)} alt={current.alt} fill sizes="100vw" className="object-contain" />
        <button type="button" onClick={() => go(-1)} aria-label={t("gallery.prev")} className={cn(arrow, "left-0")}>
          <ChevronLeft width={24} height={24} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t("gallery.next")} className={cn(arrow, "right-0")}>
          <ChevronRight width={24} height={24} />
        </button>
      </div>
      <p className="pt-3 text-center font-ticket">{(index ?? 0) + 1} / {images.length}</p>
    </div>
  );
}
