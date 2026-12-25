"use client";

import { useState } from "react";
import { dram, type MenuItem } from "@/lib/site";
import type { AddPayload } from "@/lib/cart";
import { useLang } from "@/components/providers/LangProvider";
import AddToCartButton from "@/components/cart/AddToCartButton";
import QtyStepper from "@/components/ui/QtyStepper";
import { Check } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

const MAX_QTY = 20;
const flyFromHero = () => document.querySelector<HTMLElement>("[data-detail-hero] img[data-dish]");

/** Extras, quantity and a live total, printed as this dish's ticket. */
export default function ItemOrderPanel({ item }: { item: MenuItem }) {
  const { t } = useLang();
  const addons = item.addons ?? [];
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const chosen = addons.filter((a) => selected.includes(a.name));
  const total = (item.price + chosen.reduce((s, a) => s + a.price, 0)) * qty;
  const toggle = (name: string) =>
    setSelected((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));

  const getPayload = (): AddPayload => ({
    slug: item.slug,
    name: item.name,
    img: item.img,
    price: item.price,
    qty,
    addons: chosen.map((a) => ({ name: a.name, price: a.price })),
  });

  return (
    <>
      {addons.length > 0 && (
        <fieldset className="mt-8">
          <legend className="font-display text-4xl">{t("item.extras")}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {addons.map((a) => {
              const on = selected.includes(a.name);
              return (
                <button
                  key={a.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(a.name)}
                  className={cn("flex min-h-13 cursor-pointer items-center gap-3 rounded px-3.5 py-2 text-left text-lg font-semibold", on ? "bg-cheese ring-2 ring-coal" : "bg-card ring-1 ring-seam hover:ring-2 hover:ring-coal")}
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-sm bg-paper ring-1 ring-husk" aria-hidden>
                    {on && <Check width={16} height={16} />}
                  </span>
                  <span className="flex-1 leading-tight">{a.name}</span>
                  <span className="font-ticket text-[15px]">{a.price > 0 ? `+${dram(a.price)}` : dram(0)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="ticket mt-9 max-w-lg">
        <div className="ticket-torn px-6 pb-8 pt-7 font-ticket text-[15px]">
          <p className="flex justify-between gap-4 text-base font-bold">
            <span>{qty} × {item.name}</span>
            <span className="whitespace-nowrap">{dram(item.price)}</span>
          </p>
          {chosen.map((a) => (
            <p key={a.name} className="print-line mt-1 flex justify-between gap-4">
              <span>+ {a.name}</span>
              <span className="whitespace-nowrap">{dram(a.price)}</span>
            </p>
          ))}
          <div className="mt-4 flex items-center justify-between">
            <span>{t("item.qty")}</span>
            <QtyStepper value={qty} min={1} max={MAX_QTY} onChange={setQty} />
          </div>
          <p className="mt-4 flex items-baseline justify-between border-t-2 border-dashed border-coal pt-3 text-xl font-bold">
            <span>{t("build.total")}</span>
            <span aria-live="polite">{dram(total)}</span>
          </p>
          <AddToCartButton getPayload={getPayload} flyFrom={flyFromHero} className="mt-4 min-h-14 w-full font-sans" />
        </div>
      </div>

      {/* The same button stays in reach on a phone */}
      <div className="fixed inset-x-0 bottom-0 z-(--z-actionbar) flex items-center gap-4 bg-card px-4 pt-2.5 pb-[max(.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_20px_rgba(40,24,8,.22)] md:hidden">
        <span className="font-ticket text-xl font-bold">{dram(total)}</span>
        <AddToCartButton getPayload={getPayload} flyFrom={flyFromHero} className="flex-1" />
      </div>
    </>
  );
}
