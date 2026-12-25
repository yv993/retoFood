"use client";

import Link from "next/link";
import { useState } from "react";
import { SIGNATURES, dram, getMenuItemBySlug, slugify, unsplash } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** The three burgers that wait under the lamp. */
const DISHES = SIGNATURES.map((s) => {
  const item = getMenuItemBySlug(slugify(s.name))!.item;
  return { ...item, lines: (item.ingredients ?? []).filter((x) => !/bun$/i.test(x)) };
});

/** First screen: the kitchen pass, a hot burger under the lamp and its ticket on the rail. */
export default function Hero() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const dish = DISHES[i];
  const go = (d: number) => setI((v) => (v + d + DISHES.length) % DISHES.length);

  return (
    <section className="pass hero-pass">
      <div className="pass-stage has-tall" aria-hidden>
        <picture>
          <source media="(max-width: 767px)" srcSet="/pass/pass-tall.webp" />
          <img src="/pass/pass-wide.webp" alt="" className="pass-bg" fetchPriority="high" />
        </picture>
      </div>
      <div className="hero-shade" aria-hidden />

      <h1 className="hero-title absolute left-4 top-6 font-display sm:left-8 sm:top-10 xl:left-14">
        {t("hero.l1")}
        <br />
        {t("hero.l2")}
      </h1>

      <div className="pass-stage has-tall">
        {DISHES.map((d, n) => (
          <div key={d.slug} className={cn("pass-dish", n !== i && "is-off")} aria-hidden={n !== i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={unsplash(d.img)}
              alt={d.name}
              data-hero-dish={n === i ? "" : undefined}
              fetchPriority={n === 0 ? "high" : "low"}
              className="w-full"
            />
            {n === i && (
              <span className="steam" aria-hidden>
                <i /><i /><i />
              </span>
            )}
          </div>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/pass/lamp.webp" alt="" className="pass-lamp" />
      <div className="pass-cone" aria-hidden />

      <div className="hero-words absolute inset-x-4 bottom-5 sm:inset-x-8 md:bottom-10 md:right-auto md:max-w-[560px] xl:left-14">
        <p className="text-lg font-medium leading-snug [text-shadow:0_1px_10px_rgba(0,0,0,.75)] sm:text-[1.45rem] lg:max-w-[30cqw]">
          {t("hero.sub")}
        </p>
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:gap-3.5">
          <Link href="/menu" className="btn-primary inline-flex min-h-14 items-center justify-center px-8 text-xl font-bold">
            {t("cta.start")}
          </Link>
          <Link href="/reserve" className="btn-line inline-flex min-h-14 items-center justify-center px-8 text-xl font-bold max-md:hidden">
            {t("cta.reserve")}
          </Link>
        </div>
      </div>

      <aside className="ticket hero-ticket" aria-live="polite">
        <div key={dish.slug} className="ticket-torn ticket-feed px-5 pb-7 pt-9 font-ticket text-sm leading-relaxed">
          <div className="flex justify-between">
            <span>{t("hero.onpass")}</span>
            <span>{t("hero.no", { n: i + 1 })}</span>
          </div>
          <Link href={`/menu/${dish.slug}`} lang="en" className="mb-2 mt-1.5 block font-display text-[2.75rem] leading-[.88] hover:underline">
            {dish.name}
          </Link>
          {dish.lines.map((l) => (
            <div key={l}>{l}</div>
          ))}
          <div className="mt-3 flex items-baseline justify-between border-t-2 border-dashed border-coal pt-2.5 text-lg font-bold">
            <span>{t("build.total")}</span>
            <span>{dram(dish.price)}</span>
          </div>
          <AddToCartButton
            getPayload={() => ({ slug: dish.slug, name: dish.name, img: dish.img, price: dish.price })}
            flyFrom={() => document.querySelector<HTMLElement>("[data-hero-dish]")}
            className="btn-coal mt-3.5 w-full font-sans"
          />
        </div>
      </aside>

      <div className="hero-switch">
        <button type="button" onClick={() => go(-1)} aria-label={t("hero.prev")} className="btn-line grid w-12 cursor-pointer place-items-center">
          <ChevronLeft width={24} height={24} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t("hero.next")} className="btn-line grid w-12 cursor-pointer place-items-center">
          <ChevronRight width={24} height={24} />
        </button>
      </div>
    </section>
  );
}
