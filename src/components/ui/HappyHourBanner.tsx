"use client";

import { useEffect, useState } from "react";
import { HAPPY_HOUR } from "@/lib/site";
import { useLang } from "@/components/providers/LangProvider";

interface Countdown {
  during: boolean;
  hh: string;
  mm: string;
  ss: string;
}

function compute(now: Date): Countdown {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const isHappy = (d: number) => HAPPY_HOUR.days.includes(d);

  let target: Date;
  let during = false;

  if (isHappy(day) && mins >= HAPPY_HOUR.start && mins < HAPPY_HOUR.end) {
    during = true;
    target = new Date(now);
    target.setHours(Math.floor(HAPPY_HOUR.end / 60), HAPPY_HOUR.end % 60, 0, 0);
  } else {
    // find next start within the coming week
    let found: Date | null = null;
    for (let offset = 0; offset <= 7; offset++) {
      const d = (day + offset) % 7;
      if (!isHappy(d)) continue;
      if (offset === 0 && mins >= HAPPY_HOUR.start) continue;
      const cand = new Date(now);
      cand.setDate(now.getDate() + offset);
      cand.setHours(Math.floor(HAPPY_HOUR.start / 60), HAPPY_HOUR.start % 60, 0, 0);
      found = cand;
      break;
    }
    target = found ?? new Date(now.getTime() + 3600_000);
  }

  let diff = Math.max(0, target.getTime() - now.getTime());
  const h = Math.floor(diff / 3_600_000);
  diff -= h * 3_600_000;
  const m = Math.floor(diff / 60_000);
  diff -= m * 60_000;
  const s = Math.floor(diff / 1000);

  return {
    during,
    hh: String(h).padStart(2, "0"),
    mm: String(m).padStart(2, "0"),
    ss: String(s).padStart(2, "0"),
  };
}

export default function HappyHourBanner() {
  const [cd, setCd] = useState<Countdown | null>(null);
  const { t } = useLang();

  useEffect(() => {
    const tick = () => setCd(compute(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-coal text-milk">
      <div className="flex flex-col gap-x-8 gap-y-1 px-4 py-4 sm:px-8 md:flex-row md:items-center xl:px-14">
        <p className="font-display text-3xl text-cheese">{t("happy.label")}</p>
        <p className="text-lg">{t("happy.blurb")}</p>
        {/* Fixed width, so nothing moves when the clock arrives. */}
        <p className="font-ticket text-base md:ml-auto" aria-live="off" suppressHydrationWarning>
          {t(cd?.during ? "pass.ends" : "happy.starts")}{" "}
          <span className="inline-block w-[9ch] text-right font-bold tabular-nums">
            {cd ? `${cd.hh}:${cd.mm}:${cd.ss}` : "--:--:--"}
          </span>
        </p>
      </div>
    </div>
  );
}
