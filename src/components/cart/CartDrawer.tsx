"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart";
import { dram } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import NumberTicker from "@/components/ui/NumberTicker";
import CartLine from "@/components/cart/CartLine";
import CartUpsell from "@/components/cart/CartUpsell";
import OfferRows from "@/components/cart/OfferRows";
import EmptyTicket from "@/components/cart/EmptyTicket";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export default function CartDrawer() {
  const { open, closeCart, lines, subtotal, offers } = useCart();
  const { t } = useLang();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restore = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restore.current = document.activeElement as HTMLElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCart();
        return;
      }
      if (e.key === "Tab") {
        const f = panelRef.current?.querySelectorAll<HTMLElement>(
          'button, a, input, [tabindex]:not([tabindex="-1"])',
        );
        if (!f || f.length === 0) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      restore.current?.focus?.();
    };
  }, [open, closeCart]);

  return (
    <>
      <div
        aria-hidden
        onClick={closeCart}
        className={cn(
          "fixed inset-0 z-(--z-drawer-backdrop) bg-coal/60 transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t("cart.title")}
        inert={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-(--z-drawer-panel) flex w-full max-w-[460px] flex-col bg-card text-coal transition-transform duration-300 will-change-transform",
          open ? "translate-x-0 shadow-2xl shadow-black/50" : "translate-x-full",
        )}
      >
        <div className="rail-bar shrink-0" aria-hidden />
        <header className="flex items-center justify-between px-5 pb-2 pt-5">
          <h2 className="font-display text-5xl">{t("cart.title")}</h2>
          <button ref={closeRef} type="button" onClick={closeCart} aria-label={t("cart.close")} className="btn-line grid w-12 cursor-pointer place-items-center">
            <CloseIcon width={20} height={20} />
          </button>
        </header>

        {lines.length === 0 ? (
          <EmptyTicket onNavigate={closeCart} />
        ) : (
          <>
            <ul data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5">
              {lines.map((l) => <CartLine key={l.id} line={l} onNavigate={closeCart} />)}
            </ul>
            <div className="border-t-2 border-coal px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
              <CartUpsell subtotal={subtotal} />
              <div className="mt-3"><OfferRows offers={offers} /></div>
              <p className="mt-4 flex items-baseline justify-between font-ticket text-2xl font-bold">
                <span>{t("cart.subtotal")}</span>
                <NumberTicker value={subtotal - offers.happy - offers.combo} format={(n) => dram(Math.round(n))} />
              </p>
              <p className="mt-1 text-base text-bark">{t("cart.tax")}</p>
              <Link href="/checkout" onClick={closeCart} className="btn-primary mt-4 flex min-h-14 items-center justify-center px-6 text-xl font-bold">
                {t("cta.review")}
              </Link>
              <Link href="/cart" onClick={closeCart} className="mt-1 flex min-h-11 items-center justify-center text-lg font-semibold underline underline-offset-4">
                {t("cart.full")}
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
