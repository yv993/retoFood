"use client";

import Link from "next/link";
import { useLang } from "@/components/providers/LangProvider";

/** What the order looks like before anything is on it. */
export default function EmptyTicket({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLang();
  return (
    <div className="px-6 py-14 text-center">
      <p className="font-display text-5xl">{t("cart.empty")}</p>
      <p className="mx-auto mt-3 max-w-xs text-lg text-bark">{t("cart.emptySub")}</p>
      <Link href="/menu" onClick={onNavigate} className="btn-primary mt-7 inline-flex min-h-14 items-center justify-center px-8 text-lg font-bold">
        {t("cart.browse")}
      </Link>
    </div>
  );
}
