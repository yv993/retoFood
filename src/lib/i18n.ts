/**
 * Minimal i18n. English is the source/default; RU and HY cover key strings and
 * fall back to English for anything not yet translated. Backed by a tiny
 * external store (works with useSyncExternalStore — no hydration mismatch).
 */
export type Lang = "en" | "ru" | "hy";

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "hy", label: "HY", name: "Հայերեն" },
];

import { STRINGS } from "@/lib/strings";

/** Look a key up; {name} slots are filled from vars. */
export function translate(
  lang: Lang,
  key: string,
  vars?: Record<string, string | number>,
): string {
  let out = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  if (vars) for (const k in vars) out = out.replace(`{${k}}`, String(vars[k]));
  return out;
}

/* ---- tiny external store ---- */
let current: Lang = "en";
const listeners = new Set<() => void>();

export function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
export function getSnapshot(): Lang {
  return current;
}
export function getServerSnapshot(): Lang {
  return "en";
}
function isLang(v: unknown): v is Lang {
  return v === "en" || v === "ru" || v === "hy";
}
export function setCurrentLang(l: Lang): void {
  current = l;
  try {
    localStorage.setItem("bh-lang", l);
  } catch {
    /* ignore */
  }
  if (typeof document !== "undefined") document.documentElement.lang = l;
  listeners.forEach((f) => f());
}
/** Read a previously stored choice on mount (notifies subscribers). */
export function initLang(): void {
  if (typeof window === "undefined") return;
  const stored = localStorage.getItem("bh-lang");
  if (isLang(stored) && stored !== current) {
    current = stored;
    if (typeof document !== "undefined") document.documentElement.lang = stored;
    listeners.forEach((f) => f());
  }
}
