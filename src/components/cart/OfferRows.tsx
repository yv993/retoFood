"use client";

import { dram } from "@/lib/site";
import type { Offers } from "@/lib/offers";
import { useLang } from "@/components/providers/LangProvider";

/** The offers this order earned, printed as lines that take money off. */
export default function OfferRows({ offers }: { offers: Offers }) {
  const { t } = useLang();
  const rows = [
    { id: "happy", label: t("offer.happy"), off: offers.happy },
    { id: "combo", label: offers.combos > 1 ? `${t("combo.kicker")} × ${offers.combos}` : t("combo.kicker"), off: offers.combo },
  ].filter((r) => r.off > 0);
  return rows.map((r) => (
    <p key={r.id} data-offer={r.id} className="flex justify-between gap-4 font-ticket text-base font-bold">
      <span>{r.label}</span>
      <span className="whitespace-nowrap">−{dram(r.off)}</span>
    </p>
  ));
}
