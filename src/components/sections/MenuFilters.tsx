"use client";

import type { DietTag } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import { Flame, Leaf, Search } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

const DIETS = [
  { tag: "Veg", key: "menu.veg", Icon: Leaf },
  { tag: "Spicy", key: "menu.spicy", Icon: Flame },
] as const;

/** Courses stay under the header while you scroll; on a phone the diet row scrolls away. */
export default function MenuFilters({
  tabs,
  cat,
  setCat,
  diet,
  toggleDiet,
  q,
  setQ,
}: {
  tabs: string[];
  cat: string;
  setCat: (id: string) => void;
  diet: DietTag[];
  toggleDiet: (t: DietTag) => void;
  q: string;
  setQ: (v: string) => void;
}) {
  const { t } = useLang();
  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5 px-4 pb-4 sm:px-8 xl:px-14">
        <label className="flex min-h-12 w-full items-center gap-2 rounded bg-card px-3.5 ring-1 ring-husk focus-within:ring-2 focus-within:ring-coal sm:w-80">
          <Search width={20} height={20} aria-hidden />
          <span className="sr-only">{t("menu.search")}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("menu.search")}
            className="w-full bg-transparent py-2 text-lg outline-none placeholder:text-husk"
          />
        </label>
        {DIETS.map(({ tag, key, Icon }) => (
          <button
            key={tag}
            type="button"
            aria-pressed={diet.includes(tag)}
            onClick={() => toggleDiet(tag)}
            className={cn("inline-flex min-h-12 cursor-pointer items-center gap-2 rounded px-4 text-lg font-semibold", diet.includes(tag) ? "bg-coal text-card" : "bg-card ring-1 ring-husk hover:ring-2 hover:ring-coal")}
          >
            <Icon width={18} height={18} aria-hidden /> {t(key)}
          </button>
        ))}
      </div>
      <div role="group" aria-label={t("menu.filters")} className="menu-tabs">
        {tabs.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={cat === id}
            onClick={() => setCat(id)}
            className={cn("min-h-12 shrink-0 cursor-pointer rounded px-4 text-lg font-bold", cat === id ? "bg-cheese" : "hover:bg-card")}
          >
            {t(`cat.${id}`)}
          </button>
        ))}
      </div>
    </>
  );
}
