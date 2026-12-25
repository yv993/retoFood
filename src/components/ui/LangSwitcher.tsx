"use client";

import { useLang } from "@/components/providers/LangProvider";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/** Three languages, all visible: one tap instead of a menu. */
export default function LangSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t("nav.lang")} className={cn("flex", className)}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={l.code === lang}
          aria-label={l.name}
          className={cn(
            "grid h-11 min-w-9 cursor-pointer place-items-center text-[15px] font-semibold sm:min-w-11",
            l.code === lang ? "text-cheese underline decoration-2 underline-offset-[6px]" : "text-oat hover:text-milk",
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
