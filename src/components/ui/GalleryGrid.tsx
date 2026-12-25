"use client";

import SafeImage from "@/components/ui/SafeImage";
import { useState } from "react";
import dynamic from "next/dynamic";
import { unsplash, BLUR, type GALLERY } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import { cn } from "@/lib/cn";

// Lightbox is only needed on click — load it on demand.
const Lightbox = dynamic(() => import("@/components/ui/Lightbox"));

type GalleryItem = (typeof GALLERY)[number];

/** Bento gallery with click-to-open lightbox. */
export default function GalleryGrid({
  images,
  variant = "full",
}: {
  images: readonly GalleryItem[];
  variant?: "preview" | "full";
}) {
  const { t } = useLang();
  const [active, setActive] = useState<number | null>(null);

  // Each photo's share of the wall: the first one leads, the rest keep a brick rhythm.
  const spans =
    variant === "preview"
      ? ["col-span-2 row-span-2", "", "", "", "", ""]
      : ["col-span-2 row-span-2", "", "", "md:row-span-2", "", "col-span-2", "", "", "col-span-2", "col-span-2"];

  return (
    <>
      <div className="grid auto-rows-[42vw] grid-flow-dense grid-cols-2 gap-2.5 md:auto-rows-[clamp(190px,19vw,380px)] md:grid-cols-4 md:gap-4">
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActive(i)}
            className={cn("zoom relative cursor-pointer overflow-hidden rounded bg-kraft", spans[i])}
            aria-label={t("gallery.open", { n: img.alt })}
          >
            <SafeImage
              src={unsplash(img.id, 1400)}
              alt=""
              fill
              sizes={spans[i]?.includes("col-span-2") ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 767px) 50vw, 25vw"}
              placeholder="blur"
              blurDataURL={BLUR}
              className="object-cover"
            />
          </button>
        ))}
      </div>

      <Lightbox images={images} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </>
  );
}
