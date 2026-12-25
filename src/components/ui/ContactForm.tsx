"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { useLang } from "@/components/providers/LangProvider";
import Field from "@/components/ui/Field";
import { submitContact } from "@/lib/actions";

const EMPTY = { name: "", email: "", phone: "", message: "", company: "" }; // company = honeypot
type Key = keyof typeof EMPTY;

export default function ContactForm() {
  const { toast } = useToast();
  const { t } = useLang();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [pending, setPending] = useState(false);

  const bind = (k: Key) => ({
    value: v[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setV((x) => ({ ...x, [k]: e.target.value }));
      setErrors((x) => ({ ...x, [k]: undefined }));
    },
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pending) return;
    const err: typeof errors = {};
    if (!v.name.trim()) err.name = t("co.errName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) err.email = t("form.errEmail");
    if (v.message.trim().length < 5) err.message = t("form.errMessage");
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) return document.getElementById(`ct-${first}`)?.focus();

    setPending(true);
    const res = await submitContact(v).catch(() => ({ ok: false as const, error: t("form.noAnswer") }));
    setPending(false);
    if (res.ok) {
      toast(res.delivered === false ? { title: t("form.concept"), desc: t("form.conceptBody") } : { title: t("form.sent") });
      setV(EMPTY);
    } else {
      toast({ title: t("form.fail"), desc: res.error, tone: "error" });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" {...bind("company")} className="hidden" aria-hidden />
      <Field id="ct-name" label={t("form.name")} error={errors.name}>
        {(p) => <input {...p} {...bind("name")} autoComplete="name" />}
      </Field>
      <Field id="ct-email" label={t("form.email")} error={errors.email}>
        {(p) => <input {...p} {...bind("email")} type="email" autoComplete="email" />}
      </Field>
      <Field id="ct-phone" label={t("form.phoneOpt")} className="sm:col-span-2">
        {(p) => <input {...p} {...bind("phone")} type="tel" autoComplete="tel" placeholder="+374" />}
      </Field>
      <Field id="ct-message" label={t("form.message")} error={errors.message} className="sm:col-span-2">
        {(p) => <textarea {...p} {...bind("message")} rows={5} />}
      </Field>
      <button type="submit" disabled={pending} className="btn-primary min-h-14 cursor-pointer px-10 text-xl font-bold sm:justify-self-start">
        {pending ? t("co.placing") : t("form.send")}
      </button>
    </form>
  );
}
