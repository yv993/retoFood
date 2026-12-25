"use client";

import { useRef, useState } from "react";
import { GIFT_AMOUNTS, dram } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/ui/ToastProvider";
import { fireConfetti } from "@/lib/confetti";
import { flyToCart } from "@/lib/flyToCart";
import { requestGiftCard } from "@/lib/actions";
import { useLang } from "@/components/providers/LangProvider";

const GIFT_IMG = "1568901346375-23c9450c58cd";

export default function GiftCard() {
  const { toast } = useToast();
  const { t } = useLang();
  const { addItem, openCart } = useCart();
  const [amount, setAmount] = useState(10000);
  const [pending, setPending] = useState(false);
  const visualRef = useRef<HTMLDivElement>(null);

  async function buy() {
    if (pending) return;
    setPending(true);
    addItem({
      slug: `gift-card-${amount}`,
      name: `Gift Card · ${dram(amount)}`,
      img: GIFT_IMG,
      price: amount,
      qty: 1,
    });
    flyToCart(visualRef.current);
    fireConfetti();
    openCart();
    const res = await requestGiftCard({ amount }).catch(() => ({ ok: false as const, error: t("form.noAnswer") }));
    toast(
      res.ok
        ? {
            title: t("gift.added"),
            desc: dram(amount),
          }
        : { title: t("form.fail"), desc: res.error, tone: "error" },
    );
    setPending(false);
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] xl:gap-20">
      <div className="tile-wall relative grid min-h-[380px] place-items-center overflow-hidden rounded sm:min-h-[520px]">
        <div className="rail-bar absolute inset-x-0 top-0" aria-hidden />
        <div ref={visualRef} className="ticket w-[min(84%,440px)] -rotate-2 self-start">
          <div className="ticket-torn px-7 pb-12 pt-12 sm:px-10">
            <p lang="en" className="font-display text-3xl">BurgerHouse</p>
            <p className="mt-14 font-ticket text-lg sm:mt-20">{t("gift.card")}</p>
            <p className="font-ticket text-[2.6rem] font-bold leading-tight sm:text-6xl">{dram(amount)}</p>
            <div className="mt-6 h-12 bg-[repeating-linear-gradient(90deg,var(--color-coal)_0_3px,transparent_3px_5px,var(--color-coal)_5px_6px,transparent_6px_11px)]" aria-hidden />
          </div>
        </div>
      </div>

      <div>
        <div className="grid grid-cols-2 gap-3">
          {GIFT_AMOUNTS.map((a) => (
            <button key={a} type="button" onClick={() => setAmount(a)} aria-pressed={amount === a} className="pick min-h-20 font-ticket text-xl font-bold sm:text-2xl">
              {dram(a)}
            </button>
          ))}
        </div>
        <button type="button" onClick={buy} disabled={pending} aria-busy={pending} className="btn-primary mt-6 min-h-16 w-full cursor-pointer px-8 text-xl font-bold">
          {pending ? t("co.placing") : t("cta.add")}
        </button>
      </div>
    </div>
  );
}
