"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { dram } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import NumberTicker from "@/components/ui/NumberTicker";
import OrderOnline from "@/components/ui/OrderOnline";
import CartLine from "@/components/cart/CartLine";
import CartUpsell from "@/components/cart/CartUpsell";
import OfferRows from "@/components/cart/OfferRows";
import EmptyTicket from "@/components/cart/EmptyTicket";

export default function CartView() {
  const { lines, subtotal, offers, clear } = useCart();
  const { t } = useLang();

  if (lines.length === 0) return <div className="rounded bg-card"><EmptyTicket /></div>;

  return (
    <div className="grid items-start gap-10 *:min-w-0 lg:grid-cols-[1fr_420px] xl:gap-16">
      <div>
        <ul className="rounded bg-card px-4 sm:px-7">
          {lines.map((l) => <CartLine key={l.id} line={l} />)}
          <li className="flex flex-wrap justify-between gap-x-6 py-2">
            <Link href="/menu" className="inline-flex min-h-12 items-center text-lg font-bold underline underline-offset-4">{t("cart.more")}</Link>
            <button type="button" onClick={clear} className="min-h-12 cursor-pointer text-lg text-bark underline underline-offset-4 hover:text-pepper">
              {t("cart.clear")}
            </button>
          </li>
        </ul>
      </div>
      <aside className="ticket lg:sticky lg:top-[calc(var(--rail-h)+24px)]">
        <div className="ticket-torn px-7 pb-9 pt-8">
          <CartUpsell subtotal={subtotal} />
          <div className="mt-3"><OfferRows offers={offers} /></div>
          <p className="mt-6 flex items-baseline justify-between border-t-2 border-dashed border-coal pt-4 font-ticket text-2xl font-bold">
            <span>{t("cart.subtotal")}</span>
            <NumberTicker value={subtotal - offers.happy - offers.combo} format={(n) => dram(Math.round(n))} />
          </p>
          <p className="mt-1 text-base text-bark">{t("cart.tax")}</p>
          <Link href="/checkout" className="btn-primary mt-5 flex min-h-14 items-center justify-center px-6 text-xl font-bold">
            {t("cta.review")}
          </Link>
        </div>
      </aside>
      <div className="flex flex-wrap items-center gap-4 text-lg">
        {t("cart.appQ")} <OrderOnline variant="ghost" label={t("cta.apps")} up />
      </div>
    </div>
  );
}
