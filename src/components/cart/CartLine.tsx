"use client";

import Link from "next/link";
import { useCart, lineTotal, type CartLine as Line } from "@/lib/cart";
import { dram, isCutout, unsplash } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import SafeImage from "@/components/ui/SafeImage";
import OpenBurger from "@/components/ui/OpenBurger";
import QtyStepper from "@/components/ui/QtyStepper";
import { CloseIcon } from "@/components/ui/icons";

/** One printed line of the order, in the drawer and on the cart page. */
export default function CartLine({ line: l, onNavigate }: { line: Line; onNavigate?: () => void }) {
  const { setQty, removeItem } = useCart();
  const { t } = useLang();
  const href = l.slug === "custom-burger" ? "/#builder" : `/menu/${l.slug}`;
  return (
    <li className="flex gap-4 border-b-2 border-dashed border-seam py-4">
      <span className="relative block h-20 w-20 shrink-0 overflow-hidden rounded bg-kraft">
        {l.img.startsWith("layers/") ? (
          <OpenBurger img={l.img} className="mx-1 h-[84%]" />
        ) : (
          <SafeImage src={unsplash(l.img, 300)} alt="" fill sizes="80px" className={isCutout(l.img) ? "object-contain p-1.5" : "object-cover"} />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={href} lang="en" onClick={onNavigate} className="pt-1 font-display text-[1.7rem] leading-[.95] hover:underline">
            {l.name}
          </Link>
          <button type="button" onClick={() => removeItem(l.id)} aria-label={t("cart.remove", { n: l.name })} className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded hover:bg-kraft">
            <CloseIcon width={18} height={18} />
          </button>
        </div>
        {l.addons.length > 0 && (
          <p className="font-ticket text-sm leading-snug text-bark">{l.addons.map((a) => a.name).join(", ")}</p>
        )}
        <div className="mt-2 flex items-center justify-between gap-3">
          <QtyStepper value={l.qty} max={99} onChange={(n) => setQty(l.id, n)} />
          <span className="whitespace-nowrap font-ticket text-lg font-bold">{dram(lineTotal(l))}</span>
        </div>
      </div>
    </li>
  );
}
