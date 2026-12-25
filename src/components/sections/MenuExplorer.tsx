"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BUILDER_BASE_PRICE, MENU, dram, isCutout, unsplash, BLUR, type DietTag, type MenuCategory, type MenuItem } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import OpenBurger from "@/components/ui/OpenBurger";
import ComboCallout from "@/components/ui/ComboCallout";
import DietBadge from "@/components/ui/DietBadge";
import DishShelf, { ShelfDish } from "@/components/ui/DishShelf";
import SafeImage from "@/components/ui/SafeImage";
import QuickAddButton from "@/components/cart/QuickAddButton";
import MenuFilters from "@/components/sections/MenuFilters";
import { cn } from "@/lib/cn";

/** Two short courses share one row at the end. */
const SMALL = ["kids", "sweet"];

const payload = (i: MenuItem) => ({ slug: i.slug, name: i.name, img: i.img, price: i.price });

export default function MenuExplorer() {
  const { t } = useLang();
  const [cat, setCat] = useState("all");
  const [diet, setDiet] = useState<DietTag[]>([]);
  const [q, setQ] = useState("");
  const narrowed = diet.length > 0 || q.trim() !== "";

  const toggleDiet = (d: DietTag) =>
    setDiet((v) => (v.includes(d) ? v.filter((x) => x !== d) : [...v, d]));

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return MENU.filter((c) => cat === "all" || c.id === cat)
      .map((c) => ({
        ...c,
        items: c.items.filter((it) => {
          const text = [it.name, it.desc, ...(it.ingredients ?? [])].join(" ").toLowerCase();
          return diet.every((d) => it.tags?.includes(d)) && words.every((w) => text.includes(w));
        }),
      }))
      .filter((c) => c.items.length > 0);
  }, [cat, diet, q]);

  const count = shown.reduce((n, c) => n + c.items.length, 0);
  const clear = () => {
    setCat("all");
    setDiet([]);
    setQ("");
  };

  return (
    <>
      <MenuFilters
        tabs={["all", ...MENU.map((c) => c.id)]}
        cat={cat}
        setCat={setCat}
        diet={diet}
        toggleDiet={toggleDiet}
        q={q}
        setQ={setQ}
      />
      <p className="sr-only" role="status">{t("menu.count", { n: count })}</p>

      {count === 0 ? (
        <div className="px-4 py-24 text-center">
          <p className="font-display text-4xl">{t("menu.none")}</p>
          <button type="button" onClick={clear} className="btn-primary mt-6 cursor-pointer px-8 text-lg font-bold">
            {t("menu.clear")}
          </button>
        </div>
      ) : (
        <div key={`${cat}-${diet.join()}`} className="fade-up">
          {shown.filter((c) => !SMALL.includes(c.id)).map((c) => <Course key={c.id} course={c} full={!narrowed} />)}
          <div className="flex flex-wrap [&>section]:flex-[1_1_300px] [&>#sweet]:flex-[2_1_560px]">
            {shown.filter((c) => SMALL.includes(c.id)).map((c) => <Course key={c.id} course={c} full={!narrowed} />)}
          </div>
        </div>
      )}
      <p className="px-4 py-8 text-center text-[17px] text-bark sm:px-8">{t("menu.note")}</p>
    </>
  );
}

/** Each course gets the layout its food needs. */
function Course({ course, full }: { course: MenuCategory; full: boolean }) {
  const { t } = useLang();
  const { id, items } = course;
  const title = (
    <h2 className="font-display text-[clamp(2.9rem,6vw,6.4rem)] leading-[.86] hy:text-[clamp(2rem,4.2vw,4.4rem)] hy:leading-none">
      {t(`cat.${id}`)}
    </h2>
  );
  const pad = "scroll-mt-[calc(var(--rail-h)+64px)] px-4 py-12 sm:px-8 sm:py-16 xl:px-14";

  if (id === "burgers")
    return (
      <section id={id} className="tile-wall scroll-mt-[calc(var(--rail-h)+64px)] text-milk">
        <div className="px-4 pt-12 sm:px-8 sm:pt-16 xl:px-14">{title}</div>
        <div className="mt-6">
          <DishShelf>
            {items.map((i) => <ShelfDish key={i.slug} item={i} />)}
            {full && (
              <article className="shelf-cell group">
                <Link href="/#builder" tabIndex={-1} aria-hidden className="shelf-photo">
                  <OpenBurger img="layers/cheese-cheddar" className="shelf-img max-w-[330px]" />
                </Link>
                <div className="shelf-edge" aria-hidden />
                <div className="flex flex-1 flex-col bg-night px-4 pb-7 pt-4 sm:px-6">
                  <h3 className="font-display text-[2rem] leading-[.9] sm:text-[2.6rem]">
                    <Link href="/#builder" className="tap hover:text-cheese">{t("pass.own")}</Link>
                  </h3>
                  <p className="mt-2 text-[17px] leading-snug text-oat">
                    {t("pass.ownSub", { p: dram(BUILDER_BASE_PRICE) })}
                  </p>
                </div>
              </article>
            )}
          </DishShelf>
        </div>
      </section>
    );

  if (id === "drinks")
    return (
      <section id={id} className={cn(pad, "bg-night text-milk")}>
        {title}
        <ul className="mt-6 grid gap-x-14 lg:grid-cols-2 2xl:grid-cols-3">
          {items.map((i) => (
            <li key={i.slug} data-card className="group flex items-center gap-4 border-b border-milk/20 py-3.5">
              <Photo item={i} className="h-20 w-20 shrink-0 rounded" sizes="80px" />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold leading-tight">
                  <Link href={`/menu/${i.slug}`} className="tap hover:text-cheese">{i.name}</Link>
                </h3>
                <p className="text-[16px] leading-snug text-oat max-sm:hidden">{i.desc}</p>
                <p className="mt-0.5 font-ticket text-[15px] font-semibold text-cheese">{dram(i.price)}</p>
              </div>
              <QuickAddButton payload={payload(i)} />
            </li>
          ))}
        </ul>
      </section>
    );

  if (id === "extras")
    return (
      <section id={id} className={cn(pad, "bg-kraft")}>
        {title}
        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {items.map((i) => (
            <li key={i.slug} data-card className="flex flex-col rounded bg-card p-4">
              <Link href={`/menu/${i.slug}`} tabIndex={-1} aria-hidden className="flex h-28 items-end justify-center sm:h-40">
                {i.img.startsWith("dish/") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={unsplash(i.img)} alt="" loading="lazy" className="w-full max-w-[290px]" />
                ) : (
                  <OpenBurger img={i.img} className="h-full w-full max-w-[230px]" />
                )}
              </Link>
              <div className="mt-3 flex flex-1 items-end justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold leading-tight sm:text-xl">
                    <Link href={`/menu/${i.slug}`} className="tap hover:underline">{i.name}</Link>
                  </h3>
                  <p className="mt-1 font-ticket text-[15px]">{dram(i.price)}</p>
                </div>
                <QuickAddButton payload={payload(i)} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    );

  const tall = id === "milkshakes";
  return (
    <section id={id} className={cn(pad, tall && "bg-card")}>
      {title}
      <div className={cn("mt-6 grid gap-x-4 gap-y-8 sm:gap-x-5", tall ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-5" : id === "kids" ? "" : id === "sweet" ? "sm:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-4")}>
        {items.map((i) => (
          <article key={i.slug} data-card className={cn("zoom", tall && "max-md:first:col-span-2")}>
            <Photo item={i} className={cn("w-full rounded", tall ? "aspect-[3/4] max-md:[:first-child>&]:aspect-[4/3]" : "aspect-[4/3]")} sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw" />
            <h3 lang="en" className="mt-3 font-display text-[1.9rem] leading-[.92] sm:text-4xl">
              <Link href={`/menu/${i.slug}`} className="tap hover:underline">{i.name}</Link>
            </h3>
            <div className="mt-1.5 flex items-center justify-between gap-3">
              <p className="font-ticket text-lg font-semibold">{dram(i.price)}</p>
              <QuickAddButton payload={payload(i)} />
            </div>
            <p className={cn("mt-1.5 text-[17px] leading-snug text-bark", tall && "max-sm:hidden")}>{i.desc}</p>
            <div className="mt-1.5 flex gap-4 text-tile">
              {i.tags?.map((tag) => <DietBadge key={tag} tag={tag} />)}
            </div>
          </article>
        ))}
        {id === "sides" && full && <ComboCallout className="self-start" />}
      </div>
    </section>
  );
}

/** A dish photo; a cut-out burger stands on the shelf instead. */
function Photo({ item, className, sizes }: { item: MenuItem; className: string; sizes: string }) {
  const cut = isCutout(item.img);
  return (
    <Link
      href={`/menu/${item.slug}`}
      tabIndex={-1}
      aria-hidden
      className={cn("relative block overflow-hidden bg-kraft", cut && "tile-wall", className)}
    >
      <SafeImage
        src={unsplash(item.img, 900)}
        alt=""
        fill
        sizes={sizes}
        {...(cut ? {} : { placeholder: "blur" as const, blurDataURL: BLUR })}
        className={cut ? "object-contain object-bottom px-[14%] pt-[8%]" : "object-cover"}
      />
    </Link>
  );
}
