"use client";

import { useState } from "react";
import { useLang } from "@/components/providers/LangProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { subscribeNewsletter } from "@/lib/actions";

/** VIP-list email capture — submits to a server action + success toast. */
export default function Newsletter() {
  const { toast } = useToast();
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (done || pending) return; // guard against double-submit
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      setError("Please enter a valid email.");
      return;
    }
    setError("");
    setPending(true);
    const res = await subscribeNewsletter({ email, company }).catch(() => ({ ok: false as const, error: t("form.noAnswer") }));
    setPending(false);
    if (res.ok && res.delivered === false) {
      setEmail("");
      toast({ title: t("form.concept"), desc: t("form.conceptBody") });
    } else if (res.ok) {
      setDone(true);
      setEmail("");
      toast({ title: "You're on the list", desc: "The next specials will come by email." });
      window.setTimeout(() => setDone(false), 5000);
    } else {
      setError(res.error);
      toast({ title: "Couldn't subscribe", desc: res.error, tone: "error" });
    }
  }

  if (done) {
    return (
      <div className="text-lg">
        You&rsquo;re on the list. The next specials will come by email.{" "}
        <button
          type="button"
          onClick={() => setDone(false)}
          className="cursor-pointer font-semibold underline underline-offset-4"
        >
          Subscribe again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="hidden"
        aria-hidden
      />
      <label htmlFor="vip-email" className="mb-3 block font-display text-3xl">
        {t("news.label")}
      </label>
      <div className="flex flex-wrap items-stretch gap-2">
        <input
          id="vip-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="h-12 w-0 min-w-40 flex-1 rounded bg-card px-4 text-base text-coal placeholder-husk"
        />
        <button
          type="submit"
          disabled={pending}
          className="btn-primary inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 px-5 text-base font-bold disabled:opacity-70"
        >
          {t("news.go")}
        </button>
      </div>
      {error ? (
        <p className="mt-2 text-base font-semibold text-cheese">{error}</p>
      ) : (
        <p className="mt-2 text-base opacity-80">{t("news.hint")}</p>
      )}
    </form>
  );
}
