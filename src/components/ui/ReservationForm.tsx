"use client";

import { useEffect, useMemo, useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { useLang } from "@/components/providers/LangProvider";
import Field from "@/components/ui/Field";
import QtyStepper from "@/components/ui/QtyStepper";
import { submitReservation } from "@/lib/actions";
import { slotsForDay } from "@/lib/hours";

const MAX_GUESTS = 12;
const LOCALE = { en: "en-GB", ru: "ru-RU", hy: "hy-AM" };
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
type Errors = Partial<Record<"date" | "time" | "name" | "phone", string>>;

/** Guests, day, time; the table's ticket fills in beside them. */
export default function ReservationForm() {
  const { toast } = useToast();
  const { t, lang } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  // The next seven days are worked out in the visitor's browser, not at build time.
  const [week, setWeek] = useState<Date[]>([]);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setWeek(Array.from({ length: 7 }, (_, i) => new Date(new Date().setHours(12, 0, 0, 0) + i * 864e5))),
    );
    return () => cancelAnimationFrame(id);
  }, []);

  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(LOCALE[lang], o).format(d);
  const chosen = date ? new Date(`${date}T12:00`) : null;

  // Slots follow the opening hours; today's need half an hour of notice.
  const slots = useMemo(() => {
    if (!date) return [];
    const list = slotsForDay(new Date(`${date}T12:00`).getDay());
    const now = new Date();
    if (date !== iso(now)) return list;
    const mins = now.getHours() * 60 + now.getMinutes() + 30;
    return list.filter((s) => {
      const [h, m] = s.split(":").map(Number);
      return h * 60 + m > mins;
    });
  }, [date]);

  const pickDate = (d: string) => {
    setDate(d);
    setTime("");
    setErrors((x) => ({ ...x, date: undefined, time: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pending) return;
    const bad: Errors = {};
    if (!date) bad.date = t("res.pickDay");
    if (!time) bad.time = t("res.pickTime");
    if (!name.trim()) bad.name = t("co.errName");
    if (!/^[0-9 +()-]{6,18}$/.test(phone.trim())) bad.phone = t("co.errPhone");
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) return document.getElementById(`r-${first}`)?.focus();

    setPending(true);
    const res = await submitReservation({ name, phone, date, time, guests, notes: note, company }).catch(() => ({ ok: false as const, error: t("form.noAnswer") }));
    setPending(false);
    if (res.ok) {
      toast(
        res.delivered === false ? { title: t("form.concept"), desc: t("form.conceptBody") } : {
          title: t("res.ok"),
          desc: `${t("res.ticket", { n: guests })}, ${time}`,
        },
      );
      setName("");
      setPhone("");
      setDate("");
      setTime("");
      setGuests(2);
      setNote("");
    } else {
      toast({ title: t("form.fail"), desc: res.error, tone: "error" });
    }
  }

  const legend = "mb-3 font-display text-4xl sm:text-5xl";
  return (
    <form onSubmit={onSubmit} noValidate className="grid items-start gap-12 *:min-w-0 lg:grid-cols-[1fr_400px] xl:gap-20">
      <div className="space-y-10">
        <input type="text" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} className="hidden" aria-hidden />

        <fieldset>
          <legend className={legend}>{t("res.guests")}</legend>
          <div className="flex flex-wrap items-center gap-5">
            <QtyStepper value={guests} min={1} max={MAX_GUESTS} onChange={setGuests} />
            {guests >= MAX_GUESTS && <span className="text-lg text-bark">{t("res.big")}</span>}
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>{t("res.day")}</legend>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
            {week.map((d) => (
              <button key={iso(d)} type="button" aria-pressed={date === iso(d)} onClick={() => pickDate(iso(d))} className="pick px-1 text-center">
                <span className="block text-[15px] font-normal">{fmt(d, { weekday: "short" })}</span>
                <span className="block text-2xl font-bold leading-tight">{d.getDate()}</span>
              </button>
            ))}
          </div>
          <Field id="r-date" label={t("res.other")} error={errors.date} className="mt-4 max-w-60">
            {(p) => <input {...p} type="date" min={week[0] && iso(week[0])} value={date} onChange={(e) => pickDate(e.target.value)} />}
          </Field>
        </fieldset>

        <fieldset id="r-time" tabIndex={-1} className="outline-none">
          <legend className={legend}>{t("res.time")}</legend>
          {!date ? (
            <p className="text-lg text-bark">{t("res.pickDay")}</p>
          ) : slots.length === 0 ? (
            <p className="text-lg text-bark">{t("res.noSlots")}</p>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 xl:grid-cols-8">
              {slots.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={time === s}
                  onClick={() => {
                    setTime(s);
                    setErrors((x) => ({ ...x, time: undefined }));
                  }}
                  className="pick px-0 text-center tabular-nums"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {errors.time && date && <p className="field-error">{errors.time}</p>}
        </fieldset>

        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className={legend}>{t("co.details")}</legend>
          <Field id="r-name" label={t("form.name")} error={errors.name}>
            {(p) => <input {...p} value={name} autoComplete="name" onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: undefined })); }} />}
          </Field>
          <Field id="r-phone" label={t("form.phone")} error={errors.phone}>
            {(p) => <input {...p} type="tel" value={phone} autoComplete="tel" placeholder="+374" onChange={(e) => { setPhone(e.target.value); setErrors((x) => ({ ...x, phone: undefined })); }} />}
          </Field>
          <Field id="r-note" label={t("res.notes")} className="sm:col-span-2">
            {(p) => <textarea {...p} rows={3} value={note} onChange={(e) => setNote(e.target.value)} />}
          </Field>
        </fieldset>
      </div>

      <aside className="ticket lg:sticky lg:top-[calc(var(--rail-h)-2px)]">
        <div className="ticket-torn px-7 pb-10 pt-9 font-ticket text-lg">
          <p className="font-display text-6xl">{t("res.ticket", { n: guests })}</p>
          <div className="mt-5 space-y-1 border-t-2 border-dashed border-coal pt-4" aria-live="polite">
            <p>{chosen ? fmt(chosen, { weekday: "long", day: "numeric", month: "long" }) : t("res.pickDay")}</p>
            <p className="text-3xl font-bold tabular-nums">{time || "--:--"}</p>
            {name.trim() && <p>{name}</p>}
          </div>
          <button type="submit" disabled={pending} className="btn-primary mt-6 min-h-14 w-full cursor-pointer px-6 font-sans text-xl font-bold">
            {pending ? t("co.placing") : t("res.go")}
          </button>
        </div>
      </aside>
    </form>
  );
}
