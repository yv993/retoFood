"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CHEF_SPECIAL, getMenuItemBySlug } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import DishShelf, { ShelfDish } from "@/components/ui/DishShelf";
import { ArrowRight } from "@/components/ui/icons";

const special = { ...getMenuItemBySlug(CHEF_SPECIAL.slug)!.item, desc: CHEF_SPECIAL.desc };
const [lead, ...others] = ["double-smash", "crispy-chicken-deluxe", "garden-smash"].map((s) => getMenuItemBySlug(s)!.item);

function untilMidnight() {
  const now = new Date();
  const end = new Date(now).setHours(24, 0, 0, 0);
  const s = Math.max(0, Math.floor((end - now.getTime()) / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");
}

/** The chef's special and three more burgers, on the shelf in front of the tiles. */
export default function OnThePass() {
  const { t } = useLang();
  const [left, setLeft] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setLeft(untilMidnight());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="signature" className="tile-wall scroll-mt-20 text-milk">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-4 pt-14 sm:px-8 sm:pt-20 xl:px-14">
        <h2 className="section-title font-display">{t("pass.title")}</h2>
        <Link href="/menu" className="inline-flex min-h-11 items-center gap-2 text-xl font-bold underline decoration-cheese decoration-[3px] underline-offset-8 hover:text-cheese">
          {t("cta.fullMenu")} <ArrowRight width={20} height={20} />
        </Link>
      </div>
      <div className="mt-6 sm:mt-10">
        <DishShelf>
          <ShelfDish big item={lead} />
          <ShelfDish
            item={special}
            name={CHEF_SPECIAL.name}
            price={CHEF_SPECIAL.price}
            was={CHEF_SPECIAL.was}
            note={
              <p className="mt-2 font-ticket text-[15px]">
                {t("pass.special")} · {t("pass.ends")} <span className="tabular-nums">{left}</span>
              </p>
            }
          />
          {others.map((item) => <ShelfDish key={item.slug} item={item} />)}
        </DishShelf>
      </div>
    </section>
  );
}
