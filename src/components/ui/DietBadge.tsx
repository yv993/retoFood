"use client";

import type { DietTag } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import { Flame, Leaf } from "@/components/ui/icons";

/** Veg and spicy are facts a guest filters by. Everything else needs no badge. */
export default function DietBadge({ tag }: { tag: DietTag }) {
  const { t } = useLang();
  if (tag !== "Veg" && tag !== "Spicy") return null;
  const Icon = tag === "Veg" ? Leaf : Flame;
  return (
    <span className="inline-flex items-center gap-1 text-[15px] font-semibold">
      <Icon width={16} height={16} aria-hidden /> {t(tag === "Veg" ? "menu.veg" : "menu.spicy")}
    </span>
  );
}
