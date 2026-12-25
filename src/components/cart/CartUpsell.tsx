"use client";

import { FREE_DELIVERY_THRESHOLD, dram } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";

/** How far the order is from free delivery. */
export default function CartUpsell({ subtotal }: { subtotal: number }) {
  const { t } = useLang();
  const left = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  return (
    <div>
      <p className="font-ticket text-[15px]">{left ? t("cart.free", { p: dram(left) }) : t("cart.freeYes")}</p>
      <div className="mt-2 h-2.5 overflow-hidden rounded-sm bg-kraft" aria-hidden>
        <div
          className="h-full origin-left bg-cheese transition-transform duration-500"
          style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_DELIVERY_THRESHOLD)})` }}
        />
      </div>
    </div>
  );
}
