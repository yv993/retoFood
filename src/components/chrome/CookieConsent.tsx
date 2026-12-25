"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

import { useLang } from "@/components/providers/LangProvider";

type Choice = "accepted" | "declined" | null;
const KEY = "bh-consent";
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export default function CookieConsent() {
  const [choice, setChoice] = useState<Choice>("accepted"); // assume decided → no SSR banner flash
  const [ready, setReady] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    // Basic first-party error logging (placeholder for Sentry/Logflare).
    const onError = (e: ErrorEvent) => console.error("[client-error]", e.message);
    const onRej = (e: PromiseRejectionEvent) => console.error("[unhandled-rejection]", e.reason);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRej);

    // Defer the read so we don't call setState synchronously inside the effect.
    const raf = requestAnimationFrame(() => {
      const stored = (localStorage.getItem(KEY) as Choice) ?? null;
      setChoice(stored);
      setReady(true);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRej);
    };
  }, []);

  const decide = (c: Exclude<Choice, null>) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* ignore */
    }
    setChoice(c);
  };

  const analyticsOn = ready && choice === "accepted" && !!PLAUSIBLE_DOMAIN;

  return (
    <>
      {analyticsOn && (
        <Script
          defer
          data-domain={PLAUSIBLE_DOMAIN}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}

      {/* Nothing to ask while no statistics are set up. */}
      {ready && choice === null && PLAUSIBLE_DOMAIN && (
        <div
          role="dialog"
          aria-label={t("cookie.policy")}
          className="ticket fixed inset-x-3 top-[calc(var(--rail-h)-2px)] z-(--z-popover) max-w-sm md:left-auto md:right-5"
        >
          <div className="ticket-torn px-5 pb-7 pt-5 font-ticket text-[15px] leading-relaxed">
            <p>
              {t("cookie.text")}{" "}
              <Link href="/cookie-policy" className="underline underline-offset-4">
                {t("cookie.policy")}
              </Link>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 font-sans text-base font-bold">
              <button onClick={() => decide("declined")} className="btn-line cursor-pointer px-3">
                {t("cookie.no")}
              </button>
              <button onClick={() => decide("accepted")} className="btn-coal cursor-pointer px-3">
                {t("cookie.yes")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
