"use client";

import { useEffect, useRef } from "react";
import SafeImage from "@/components/ui/SafeImage";
import { unsplash } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";

/**
 * The dark chapter. Three shots on one screen, played by scrolling: fire, beef
 * in the fire, the finished burger under the lamp. The flames themselves are a
 * real clip and keep burning while the visitor stands still.
 */
export default function GrillFilm() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let near = false;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      el.style.setProperty("--p", p.toFixed(4));
      // The clip rests once the flames have faded out.
      if (near && p < 0.72) {
        if (v.paused) void v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    };
    const onScroll = () => {
      if (near && !raf) raf = requestAnimationFrame(read);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near && !v.getAttribute("src")) {
          v.src = window.matchMedia("(max-width: 767px)").matches ? "/pass/fire-tall.mp4" : "/pass/fire-wide.mp4";
        }
        read();
      },
      { rootMargin: "60% 0px" },
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} id="grill" className="film">
      <div className="film-stage">
        <div className="film-shot film-beef">
          <SafeImage src={unsplash("1658078367143-1a24488f1704")} alt="Burger patties over open flames" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="film-shot film-fire">
          <video ref={video} muted loop playsInline preload="none" poster="/pass/fire-wide.jpg" aria-hidden tabIndex={-1} />
        </div>
        <div className="film-shot film-pass pass">
          <div className="pass-stage" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pass/pass-wide.webp" alt="" loading="lazy" className="pass-bg" />
            <div className="pass-dish">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pass/dish/double-smash.webp" alt="" loading="lazy" className="w-full" />
              <span className="steam"><i /><i /><i /></span>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pass/lamp.webp" alt="" loading="lazy" className="pass-lamp" />
          <div className="pass-cone" aria-hidden />
        </div>
        <div className="film-dark" aria-hidden />

        {[1, 2, 3].map((n) => (
          <div key={n} className={`film-text film-text-${n}`}>
            <h2 className="section-title font-display">{t(`film.${n}`)}</h2>
            <p className="mt-4 max-w-lg text-xl font-medium leading-snug sm:text-2xl">{t(`film.${n}b`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
