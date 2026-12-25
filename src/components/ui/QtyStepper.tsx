"use client";

import { useLang } from "@/components/providers/LangProvider";
import { Minus, Plus } from "@/components/ui/icons";

/** Minus, number, plus. Used on the dish page and in the cart. */
export default function QtyStepper({
  value,
  min = 0,
  max,
  onChange,
}: {
  value: number;
  min?: number;
  max: number;
  onChange: (n: number) => void;
}) {
  const { t } = useLang();
  const btn = "grid h-11 w-11 cursor-pointer place-items-center rounded ring-1 ring-coal hover:bg-cheese disabled:cursor-not-allowed disabled:opacity-35";
  return (
    <span className="inline-flex items-center gap-1">
      <button type="button" className={btn} disabled={value <= min} aria-label={t("cart.less")} onClick={() => onChange(value - 1)}>
        <Minus width={18} height={18} />
      </button>
      <span className="min-w-10 text-center text-lg font-bold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={btn} disabled={value >= max} aria-label={t("cart.plus")} onClick={() => onChange(value + 1)}>
        <Plus width={18} height={18} />
      </button>
    </span>
  );
}
