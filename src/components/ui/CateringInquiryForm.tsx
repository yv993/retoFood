"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { fireConfetti } from "@/lib/confetti";
import { submitCatering } from "@/lib/actions";
import { CATERING } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";
import Field from "@/components/ui/Field";

export interface CateringSelection {
  packageId: string;
  packageName: string;
  guests: number;
  addOns: string[]; // display names
  estimate: number;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
}

/** The form's own send button is on the ticket beside it (`form="catering"`). */
export default function CateringInquiryForm({
  selection,
  pending,
  setPending,
}: {
  selection: CateringSelection;
  pending: boolean;
  setPending: (v: boolean) => void;
}) {
  const { t } = useLang();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("");
  const [type, setType] = useState<string>(CATERING.eventTypes[0]);
  const [serviceStyle, setServiceStyle] = useState<string>(CATERING.serviceStyles[2]);
  const [budget, setBudget] = useState<string>("");
  const [veg, setVeg] = useState("");
  const [vegan, setVegan] = useState("");
  const [halal, setHalal] = useState("");
  const [allergyNotes, setAllergyNotes] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pending) return;
    const err: Errors = {};
    if (!name.trim()) err.name = t("co.errName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) err.email = t("form.errEmail");
    if (!/^[0-9 +()-]{6,18}$/.test(phone.trim())) err.phone = t("co.errPhone");
    setErrors(err);
    const first = (["name", "phone", "email"] as const).find((k) => err[k]);
    if (first) return document.getElementById(`c-${first}`)?.focus();

    setPending(true);
    const res = await submitCatering({
      name,
      email,
      phone,
      venue,
      date,
      startTime,
      duration,
      guests: String(selection.guests),
      type,
      serviceStyle,
      budget: budget || undefined,
      packageId: selection.packageId,
      packageName: selection.packageName,
      addOns: selection.addOns,
      estimate: selection.estimate,
      dietary: {
        veg: veg ? Number(veg) : undefined,
        vegan: vegan ? Number(vegan) : undefined,
        halal: halal ? Number(halal) : undefined,
        allergyNotes: allergyNotes || undefined,
      },
      message,
      company,
    }).catch(() => ({ ok: false as const, error: t("form.noAnswer") }));
    setPending(false);

    if (res.ok) {
      toast(res.delivered === false ? { title: t("form.concept"), desc: t("form.conceptBody") } : { title: t("form.sent") });
      if (res.delivered !== false) fireConfetti();
      setName("");
      setEmail("");
      setPhone("");
      setVenue("");
      setDate("");
      setStartTime("");
      setDuration("");
      setBudget("");
      setVeg("");
      setVegan("");
      setHalal("");
      setAllergyNotes("");
      setMessage("");
      setErrors({});
    } else {
      toast({ title: t("form.fail"), desc: res.error, tone: "error" });
    }
  }

  const opt = <span className="font-normal text-bark">{t("form.optional")}</span>;
  return (
    <form id="catering" onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} className="hidden" aria-hidden />
      <Field id="c-name" label={t("form.name")} error={errors.name}>
        {(p) => <input {...p} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />}
      </Field>
      <Field id="c-phone" label={t("form.phone")} error={errors.phone}>
        {(p) => <input {...p} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="+374" />}
      </Field>
      <Field id="c-email" label={t("form.email")} error={errors.email}>
        {(p) => <input {...p} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />}
      </Field>
      <Field id="c-venue" label={t("catering.venue")}>
        {(p) => <input {...p} value={venue} onChange={(e) => setVenue(e.target.value)} autoComplete="street-address" />}
      </Field>
      <Field id="c-date" label={t("catering.date")}>
        {(p) => <input {...p} type="date" value={date} onChange={(e) => setDate(e.target.value)} />}
      </Field>
      <Field id="c-time" label={t("catering.time")}>
        {(p) => <input {...p} type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />}
      </Field>
      <Field id="c-type" label={t("catering.type")}>
        {(p) => <select {...p} value={type} onChange={(e) => setType(e.target.value)}>{CATERING.eventTypes.map((x) => <option key={x}>{x}</option>)}</select>}
      </Field>
      <Field id="c-style" label={t("catering.style")}>
        {(p) => <select {...p} value={serviceStyle} onChange={(e) => setServiceStyle(e.target.value)}>{CATERING.serviceStyles.map((x) => <option key={x}>{x}</option>)}</select>}
      </Field>
      <Field id="c-duration" label={<>{t("catering.long")} {opt}</>}>
        {(p) => <input {...p} value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="3 hours" />}
      </Field>
      <Field id="c-budget" label={<>{t("catering.budget")} {opt}</>}>
        {(p) => (
          <select {...p} value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">{t("catering.nobudget")}</option>
            {CATERING.budgets.map((x) => <option key={x}>{x}</option>)}
          </select>
        )}
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="field-label">{t("catering.eat")} {opt}</legend>
        <div className="grid grid-cols-3 gap-3">
          {([["veg", t("catering.veg"), veg, setVeg], ["vegan", t("catering.vegan"), vegan, setVegan], ["halal", t("catering.halal"), halal, setHalal]] as const).map(([id, label, value, set]) => (
            <label key={id} className="text-base">
              {label}
              <input type="number" min={0} value={value} onChange={(e) => set(e.target.value)} placeholder="0" className="field mt-1" />
            </label>
          ))}
        </div>
      </fieldset>
      <Field id="c-allergy" label={<>{t("catering.allergy")} {opt}</>} className="sm:col-span-2">
        {(p) => <input {...p} value={allergyNotes} onChange={(e) => setAllergyNotes(e.target.value)} />}
      </Field>
      <Field id="c-msg" label={<>{t("catering.else")} {opt}</>} className="sm:col-span-2">
        {(p) => <textarea {...p} rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />}
      </Field>
    </form>
  );
}
