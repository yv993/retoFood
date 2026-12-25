"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/cn";
import { MenuIcon, CloseIcon } from "@/components/ui/icons";
import LangSwitcher from "@/components/ui/LangSwitcher";
import CartButton from "@/components/cart/CartButton";
import { useLang } from "@/components/providers/LangProvider";

/** Dark green header with the steel ticket rail running under it. */
export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-(--z-navbar) text-milk">
      <div className="relative bg-tiledk">
        <div className="flex h-[calc(var(--rail-h)-10px)] items-center gap-3 px-4 max-[359px]:gap-1.5 max-[359px]:px-3 sm:gap-8 sm:px-8 xl:px-14">
          <Link href="/" lang="en" className="flex min-h-11 items-center font-display text-[clamp(1.75rem,9.2vw,2.3rem)] leading-none sm:text-[2.6rem]">
            BurgerHouse
          </Link>

          <nav className="hidden items-center gap-7 whitespace-nowrap text-[17px] font-semibold hy:gap-5 hy:text-base xl:flex 2xl:hy:gap-7 2xl:hy:text-[17px]" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                data-active={pathname.startsWith(l.href)}
                aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                className="navlink flex min-h-11 min-w-11 items-center"
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex h-full items-center gap-1.5 sm:gap-4">
            <LangSwitcher className="max-sm:hidden" />
            <CartButton withId />
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded xl:hidden"
              aria-label={t(open ? "nav.close" : "nav.open")}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <CloseIcon width={26} height={26} /> : <MenuIcon width={26} height={26} />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" inert={!open} className={cn("nav-mobile xl:hidden", open && "open")}>
          <div>
            <nav className="flex flex-col px-4 pb-5 pt-1 sm:px-8" aria-label="Mobile">
              {[...NAV_LINKS, { href: "/contact", key: "nav.contact" }].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-13 items-center border-b border-milk/15 font-display text-4xl leading-none"
                >
                  {t(l.key)}
                </Link>
              ))}
              <LangSwitcher className="mt-3 sm:hidden [&>button]:min-w-16" />
            </nav>
          </div>
        </div>
      </div>
      <div className="rail-bar" aria-hidden />
    </header>
  );
}
