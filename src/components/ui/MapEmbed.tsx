"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

/** Lazily mounts the OpenStreetMap iframe only when it scrolls near the viewport. */
export default function MapEmbed({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    if (!("IntersectionObserver" in window)) {
      const raf = requestAnimationFrame(() => setShow(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded bg-card ${className ?? ""}`}
    >
      {show ? (
        <iframe
          title="Map of BurgerHouse, Saryan Street, Yerevan"
          src={SITE.contact.mapEmbed}
          className="h-80 w-full sepia-[.25]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="grid h-80 w-full place-items-center text-base text-husk">
          <span className="map-wait">Loading map…</span>
          {/* without scripts the map never comes: globals.css shows this instead */}
          <a href={SITE.contact.mapLink} className="map-open min-h-11 items-center px-4 text-lg font-bold text-coal underline underline-offset-4">
            Open the map
          </a>
        </div>
      )}
    </div>
  );
}
