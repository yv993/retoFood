"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { useLang } from "@/components/providers/LangProvider";
import { cn } from "@/lib/cn";

/** The order so far, as a small paper ticket in the header. */
export default function CartButton({ withId = false }: { withId?: boolean }) {
  const { count, openCart, lastAddedAt } = useCart();
  const { t } = useLang();
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    if (lastAddedAt === 0) return;
    const r = requestAnimationFrame(() => setBounce(true));
    const id = setTimeout(() => setBounce(false), 540);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(id);
    };
  }, [lastAddedAt]);

  return (
    <button
      {...(withId ? { id: "cart-target" } : {})}
      type="button"
      onClick={openCart}
      aria-label={t("cart.open", { n: count })}
      className={cn(
        "ticket-torn flex h-11 cursor-pointer items-center gap-2 px-3 pb-1.5 font-ticket text-[15px] max-[359px]:gap-1 max-[359px]:px-2 max-[359px]:text-[14px] sm:gap-2.5 sm:px-4 font-bold text-coal transition-colors",
        count > 0 ? "bg-cheese" : "bg-card hover:bg-white",
      )}
    >
      {t("cart.tab")}
      <span className={cn("min-w-[1ch] tabular-nums", bounce && "badge-pop")}>
        {count > 99 ? "99+" : count}
      </span>
    </button>
  );
}
