"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart, lineTotal } from "@/lib/cart";
import { deliveryFeeFor, dram } from "@/lib/site";
import { orderTotals } from "@/lib/offers";
import { placeOrder, createCheckoutSession } from "@/lib/actions";
import { useLang } from "@/components/providers/LangProvider";
import Field from "@/components/ui/Field";
import NumberTicker from "@/components/ui/NumberTicker";
import OrderOnline from "@/components/ui/OrderOnline";
import EmptyTicket from "@/components/cart/EmptyTicket";
import OfferRows from "@/components/cart/OfferRows";
import { useToast } from "@/components/ui/ToastProvider";
import { Truck, Pin } from "@/components/ui/icons";

type Fulfillment = "delivery" | "pickup";
type PayMethod = "cash" | "restaurant" | "online";

const TIP_PCTS = [0, 5, 10, 15];

// ── Stripe is intentionally deferred (not available in Armenia yet) ──────────
// Online card payment turns on automatically the moment Stripe keys exist.
// To re-enable later: set STRIPE_SECRET_KEY + NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
// (+ STRIPE_WEBHOOK_SECRET) — see README/DEPLOYMENT.md. No code change needed.
const STRIPE_ENABLED = !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

export default function CheckoutView() {
  const { lines, happyNow, syncClock, clear } = useCart();
  const { t } = useLang();
  const { toast } = useToast();
  const router = useRouter();
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [payMethod, setPayMethod] = useState<PayMethod>("cash");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [tipPct, setTipPct] = useState(0);
  const [promo, setPromo] = useState("");
  const [placing, setPlacing] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<"name" | "phone" | "address", string>>>({});

  if (lines.length === 0) return <div className="rounded bg-card"><EmptyTicket /></div>;

  // The server looks the prices up itself, so none are sent.
  const request = lines.map((l) => ({ slug: l.slug, qty: l.qty, addons: l.addons.map((a) => a.name) }));
  const { food } = orderTotals(lines, { happyNow, fulfillment, tip: 0 });
  const tip = Math.round((food * tipPct) / 100);
  const { subtotal, offers, deliveryFee, tax, total } = orderTotals(lines, { happyNow, fulfillment, tip });
  const fee = deliveryFeeFor(subtotal, "delivery");

  // Payment options depend on fulfillment; "online" only appears when Stripe is on.
  const payOptions: { id: PayMethod; label: string }[] = [
    fulfillment === "delivery" ? { id: "cash", label: "co.cash" } : { id: "restaurant", label: "co.atRest" },
    ...(STRIPE_ENABLED ? [{ id: "online" as const, label: "co.online" }] : []),
  ];

  function changeFulfillment(next: Fulfillment) {
    setFulfillment(next);
    // Keep the payment method valid for the new mode.
    setPayMethod((cur) => (cur === "online" ? "online" : next === "delivery" ? "cash" : "restaurant"));
  }

  /** The offers changed between looking and sending: show the new total before anything is ordered. */
  function totalChanged(serverNow: number) {
    syncClock(serverNow);
    toast({ title: t("co.changed"), desc: t("co.changedSub") });
  }

  async function payOnline() {
    const res = await createCheckoutSession({
      lines: request,
      fulfillment,
      tip,
      seenTotal: total,
      promo: promo.trim() || undefined,
    }).catch((): Awaited<ReturnType<typeof createCheckoutSession>> => ({ error: t("form.noAnswer") }));
    if (res.changedAt) {
      totalChanged(res.changedAt);
      return false;
    }
    if (res.url) {
      window.location.assign(res.url); // → Stripe Checkout
      return true;
    }
    toast({ title: t("co.fail"), desc: res.error, tone: "error" });
    return false;
  }

  async function submitOrder() {
    if (placing) return;
    const bad: typeof errors = {};
    if (!name.trim()) bad.name = t("co.errName");
    if (!/^[0-9 +()-]{6,18}$/.test(phone.trim())) bad.phone = t("co.errPhone");
    if (fulfillment === "delivery" && !address.trim()) bad.address = t("co.errAddress");
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) {
      document.getElementById(`co-${first}`)?.focus();
      return;
    }

    setPlacing(true);

    if (payMethod === "online") {
      const ok = await payOnline();
      if (!ok) setPlacing(false);
      return;
    }

    const res = await placeOrder({
      lines: request,
      fulfillment,
      paymentMethod: payMethod,
      name,
      phone,
      email: email.trim() || undefined,
      address: address.trim() || undefined,
      notes: notes.trim() || undefined,
      tip,
      seenTotal: total,
      promo: promo.trim() || undefined,
    }).catch((): Awaited<ReturnType<typeof placeOrder>> => ({ ok: false, error: t("form.noAnswer") }));

    if (res.ok) {
      clear();
      router.push(`/checkout/success?ref=${encodeURIComponent(res.ref)}`);
      return;
    }
    setPlacing(false);
    if (res.changedAt) return totalChanged(res.changedAt);
    toast({ title: t("co.fail"), desc: res.error, tone: "error" });
  }

  /** A labelled input; the error sits under the field it belongs to. */
  const field = (
    id: "name" | "phone" | "email" | "address",
    value: string,
    set: (v: string) => void,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => {
    const err = id === "email" ? undefined : errors[id];
    return (
      <Field id={`co-${id}`} label={t(`co.${id}`)} error={err}>
        {(p) => (
          <input
            {...p}
            {...props}
            value={value}
            onChange={(e) => {
              set(e.target.value);
              if (err) setErrors((x) => ({ ...x, [id]: undefined }));
            }}
          />
        )}
      </Field>
    );
  };
  const legend = "mb-3 font-display text-4xl sm:text-5xl";
  const row = "flex justify-between gap-4";

  return (
    <div className="grid items-start gap-12 *:min-w-0 lg:grid-cols-[1fr_440px] xl:gap-20">
      <form
        id="checkout"
        noValidate
        className="space-y-12"
        onSubmit={(e) => {
          e.preventDefault();
          submitOrder();
        }}
      >
        <fieldset>
          <legend className={legend}>{t("co.how")}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {([
              { id: "delivery", Icon: Truck, sub: t("co.deliverySub", { p: fee ? dram(fee) : t("co.free").toLowerCase() }) },
              { id: "pickup", Icon: Pin, sub: t("co.pickupSub") },
            ] as const).map(({ id, Icon, sub }) => (
              <button key={id} type="button" aria-pressed={fulfillment === id} onClick={() => changeFulfillment(id)} className="pick flex min-h-20 items-center gap-4 text-left">
                <Icon width={28} height={28} aria-hidden />
                <span>
                  <span className="block text-xl font-bold">{t(`co.${id}`)}</span>
                  <span className="font-normal">{sub}</span>
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className={legend}>{t("co.details")}</legend>
          <div>{field("name", name, setName, { autoComplete: "name" })}</div>
          <div>{field("phone", phone, setPhone, { type: "tel", autoComplete: "tel", placeholder: "+374" })}</div>
          {fulfillment === "delivery" && (
            <div className="sm:col-span-2">
              {field("address", address, setAddress, { autoComplete: "street-address", placeholder: t("co.addressPh") })}
            </div>
          )}
          <div className="sm:col-span-2">{field("email", email, setEmail, { type: "email", autoComplete: "email" })}</div>
          <div className="sm:col-span-2">
            <label htmlFor="co-notes" className="field-label">{t("co.notes")}</label>
            <textarea id="co-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t("co.notesPh")} className="field" />
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>{t("co.pay")}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {payOptions.map((o) => (
              <button key={o.id} type="button" aria-pressed={payMethod === o.id} onClick={() => setPayMethod(o.id)} className="pick min-h-14 text-left text-xl">
                {t(o.label)}
              </button>
            ))}
          </div>
          {!STRIPE_ENABLED && <p className="mt-3 text-bark">{t("co.noCard")}</p>}
        </fieldset>

        <div className="grid gap-8 sm:grid-cols-2">
          <fieldset>
            <legend className="field-label">{t("co.tip")}</legend>
            <div className="flex flex-wrap gap-2">
              {TIP_PCTS.map((p) => (
                <button key={p} type="button" aria-pressed={tipPct === p} onClick={() => setTipPct(p)} className="pick">
                  {p === 0 ? t("co.noTip") : `${p}%`}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="co-promo" className="field-label">{t("co.promo")}</label>
            <input id="co-promo" value={promo} onChange={(e) => setPromo(e.target.value)} className="field" />
          </div>
        </div>
      </form>

      <aside className="ticket lg:sticky lg:top-[calc(var(--rail-h)-2px)]">
        <div className="ticket-torn px-7 pb-10 pt-8 font-ticket text-base">
          <ul className="space-y-2">
            {lines.map((l) => (
              <li key={l.id}>
                <span className={`${row} font-bold`}>
                  <span>{l.qty} × {l.name}</span>
                  <span className="whitespace-nowrap">{dram(lineTotal(l))}</span>
                </span>
                {l.addons.length > 0 && <span className="block pl-6 text-[15px] text-bark">{l.addons.map((a) => a.name).join(", ")}</span>}
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t-2 border-dashed border-seam pt-4">
            <p className={row}><span>{t("cart.subtotal")}</span><span>{dram(subtotal)}</span></p>
            <OfferRows offers={offers} />
            <p className={row}><span>{t(`co.${fulfillment}`)}</span><span>{deliveryFee ? dram(deliveryFee) : t("co.free")}</span></p>
            <p className={row}><span>{t("co.vat")}</span><span>{dram(tax)}</span></p>
            {tip > 0 && <p className={row}><span>{t("co.tip")} {tipPct}%</span><span>{dram(tip)}</span></p>}
          </div>
          <p className={`${row} mt-4 items-baseline border-t-2 border-dashed border-coal pt-4 text-2xl font-bold`}>
            <span>{t("build.total")}</span>
            <NumberTicker value={total} format={(n) => dram(Math.round(n))} />
          </p>
          <button type="submit" form="checkout" disabled={placing} className="btn-primary mt-5 min-h-14 w-full cursor-pointer px-6 font-sans text-xl font-bold">
            {placing ? t("co.placing") : t("co.place")}
          </button>
          <p className="mt-4 font-sans text-base text-bark">{t("concept.body")}</p>
        </div>
      </aside>

      <div className="flex flex-wrap items-center gap-4 text-lg">
        {t("cart.appQ")} <OrderOnline variant="ghost" label={t("cta.apps")} up />
      </div>
    </div>
  );
}
