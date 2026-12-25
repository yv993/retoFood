"use client";

import { useMemo, useState } from "react";
import { CATERING, dram } from "@/lib/site";
import { createCateringDeposit } from "@/lib/actions";
import NumberTicker from "@/components/ui/NumberTicker";
import CateringInquiryForm from "@/components/ui/CateringInquiryForm";
import { useLang } from "@/components/providers/LangProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { Minus, Plus } from "@/components/ui/icons";

const STRIPE_ENABLED = !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

export default function CateringExperience() {
  const { toast } = useToast();
  const { t } = useLang();
  const [packageId, setPackageId] = useState<string>("signature");
  const [guests, setGuests] = useState<number>(40);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [depositPending, setDepositPending] = useState(false);

  const pkg = CATERING.packages.find((p) => p.id === packageId) ?? CATERING.packages[1];
  const safeGuests = Math.max(CATERING.minGuests, Number.isFinite(guests) ? guests : CATERING.minGuests);

  const { estimate, addOnNames } = useMemo(() => {
    const base = pkg.perGuest * safeGuests;
    let addTotal = 0;
    const names: string[] = [];
    for (const id of addOnIds) {
      const a = CATERING.addOns.find((x) => x.id === id);
      if (!a) continue;
      addTotal += a.perGuest ? a.price * safeGuests : a.price;
      names.push(a.name);
    }
    return { estimate: base + addTotal, addOnNames: names };
  }, [pkg, safeGuests, addOnIds]);

  const toggleAddOn = (id: string) =>
    setAddOnIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  async function handleDeposit() {
    if (depositPending) return;
    setDepositPending(true);
    const res = await createCateringDeposit({ packageName: pkg.name, guests: safeGuests });
    if (res.url) {
      window.location.assign(res.url);
      return;
    }
    setDepositPending(false);
    toast({ title: t("catering.depositFail"), desc: res.error, tone: "error" });
  }

  const setClean = (n: number) => setGuests(Math.max(CATERING.minGuests, Math.min(500, n || CATERING.minGuests)));
  const legend = "mb-4 font-display text-4xl sm:text-5xl";
  const row = "flex justify-between gap-4";
  const stepBtn = "pick grid w-12 place-items-center p-0";

  return (
    <section className="px-4 pb-20 sm:px-8 xl:px-14">
      <h2 className="section-title mb-8 font-display">{t("catering.quote")}</h2>
      <div className="grid items-start gap-12 *:min-w-0 lg:grid-cols-[1fr_420px] xl:gap-16">
        <div className="space-y-14">
          <fieldset>
            <legend className={legend}>{t("catering.menu")}</legend>
            <div className="grid gap-3 xl:grid-cols-3">
              {CATERING.packages.map((p) => (
                <button key={p.id} type="button" aria-pressed={p.id === packageId} onClick={() => setPackageId(p.id)} className="pick flex flex-col p-5 text-left">
                  <span className="font-display text-4xl" lang="en">{p.name}</span>
                  <span className="mt-1.5 font-ticket text-xl font-bold">{dram(p.perGuest)}</span>
                  <span className="font-normal">{t("catering.per")}, {p.guests.replace(" guests", "")}</span>
                  <span lang="en" className="mt-4 block space-y-1.5 font-normal leading-snug">
                    {p.inclusions.map((x) => <span key={x} className="block border-t border-coal/25 pt-1.5">{x}</span>)}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>{t("catering.guests")}</legend>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
              <button type="button" aria-label={t("catering.fewer")} onClick={() => setClean(safeGuests - 5)} className={stepBtn}><Minus width={20} height={20} /></button>
              <label className="sr-only" htmlFor="guest-count">{t("catering.guests")}</label>
              <input id="guest-count" type="number" min={CATERING.minGuests} value={guests || ""} onChange={(e) => setGuests(Number(e.target.value))} onBlur={() => setClean(guests)} className="field w-28 text-center text-2xl font-bold" />
              <button type="button" aria-label={t("catering.more")} onClick={() => setClean(safeGuests + 5)} className={stepBtn}><Plus width={20} height={20} /></button>
              <span className="w-full text-lg text-bark sm:ml-3 sm:w-auto">{t("catering.from", { n: CATERING.minGuests })}</span>
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>{t("catering.add")}</legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {CATERING.addOns.map((a) => (
                <button key={a.id} type="button" onClick={() => toggleAddOn(a.id)} aria-pressed={addOnIds.includes(a.id)} className="pick p-4 text-left">
                  <span className="flex flex-wrap justify-between gap-x-3 text-xl font-bold">
                    {a.name}
                    <span className="whitespace-nowrap font-ticket text-base">{dram(a.price)}{a.perGuest ? ` ${t("catering.each")}` : ""}</span>
                  </span>
                  <span lang="en" className="font-normal">{a.desc}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <h3 className={legend}>{t("catering.event")}</h3>
            <CateringInquiryForm
              pending={pending}
              setPending={setPending}
              selection={{ packageId: pkg.id, packageName: pkg.name, guests: safeGuests, addOns: addOnNames, estimate }}
            />
          </div>
        </div>

        <aside className="ticket lg:sticky lg:top-[calc(var(--rail-h)-2px)]">
          <div className="ticket-torn px-5 pb-10 pt-9 font-ticket sm:px-7 text-base">
            <p className={`${row} font-bold`}>
              <span>{safeGuests} × {pkg.name}</span>
              <span className="whitespace-nowrap">{dram(pkg.perGuest * safeGuests)}</span>
            </p>
            {CATERING.addOns.filter((a) => addOnIds.includes(a.id)).map((a) => (
              <p key={a.id} className={`${row} print-line mt-1.5`}>
                <span>+ {a.name}</span>
                <span className="whitespace-nowrap">{dram(a.perGuest ? a.price * safeGuests : a.price)}</span>
              </p>
            ))}
            <p className={`${row} mt-4 flex-wrap items-baseline border-t-2 border-dashed border-coal pt-4 text-2xl font-bold`}>
              <span>{t("catering.estimate")}</span>
              <NumberTicker value={estimate} format={(n) => dram(Math.round(n))} />
            </p>
            <p className="mt-1">{dram(Math.round(estimate / safeGuests))} {t("catering.per")}</p>
            <button type="submit" form="catering" disabled={pending} className="btn-primary mt-6 min-h-14 w-full cursor-pointer px-6 font-sans text-xl font-bold">
              {pending ? t("catering.sending") : t("catering.ask")}
            </button>
            {STRIPE_ENABLED && (
              <button type="button" onClick={handleDeposit} disabled={depositPending} className="btn-line mt-2.5 min-h-14 w-full cursor-pointer px-6 font-sans text-lg font-bold">
                {depositPending ? t("catering.starting") : t("catering.deposit")}
              </button>
            )}
            <p className="mt-4 font-sans text-bark">{t("catering.note")}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
