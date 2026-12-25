"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import {
  subscribe,
  getSnapshot,
  getServerSnapshot,
  setCurrentLang,
  initLang,
  translate,
  type Lang,
} from "@/lib/i18n";

/** Subscribe to the active language and translate keys. */
export function useLang() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    lang,
    setLang: (l: Lang) => setCurrentLang(l),
    t: (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars),
  };
}

/** Hydrates the stored language choice once on mount. */
export default function LangProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    initLang();
  }, []);
  return <>{children}</>;
}

/** One translated text, for use inside server components. */
export function T({ k, vars }: { k: string; vars?: Record<string, string | number> }) {
  return <>{useLang().t(k, vars)}</>;
}
