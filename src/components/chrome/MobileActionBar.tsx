"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { useLang } from "@/components/providers/LangProvider";
import { Phone } from "@/components/ui/icons";

/** Always-reachable bar on phones: menu, table, call, and the order once it has something. */
export default function MobileActionBar() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const { t } = useLang();

  // Dish pages have their own sticky "Add to order" bar; checkout has one job.
  if (/^\/menu\/.+/.test(pathname) || pathname === "/checkout" || pathname.startsWith("/admin")) return null;

  const cls = "flex min-h-12 items-center justify-center rounded px-2 text-[17px] font-bold";
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-(--z-actionbar) bg-tiledk px-3 pt-2 text-milk md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-[1fr_1fr_3.25rem] gap-2">
        {count > 0 ? (
          <button type="button" onClick={openCart} className={`${cls} btn-primary cursor-pointer`}>
            {t("cart.tab")} {count}
          </button>
        ) : (
          <Link href="/menu" className={`${cls} btn-primary`}>
            {t("nav.menu")}
          </Link>
        )}
        <Link href="/reserve" className={`${cls} btn-line`}>
          {t("nav.reserve")}
        </Link>
        <a href={`tel:${SITE.contact.phoneHref}`} aria-label={t("cta.call")} className={`${cls} btn-line`}>
          <Phone width={20} height={20} />
        </a>
      </div>
    </div>
  );
}
