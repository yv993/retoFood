"use client";

import { useEffect, useState } from "react";
import { happyHour } from "@/lib/offers";
import { useLang } from "@/components/providers/LangProvider";

/** The clock on the strip: until the happy hour ends, or until the next one. */
function compute(at: number) {
  const { on, left } = happyHour(at);
  const s = Math.floor(left / 1000);
  const clock = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");
  return { on, clock };
}

export default function HappyHourBanner() {
  const [cd, setCd] = useState<ReturnType<typeof compute> | null>(null);
  const { t } = useLang();

  useEffect(() => {
    const tick = () => setCd(compute(Date.now()));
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
          {t(cd?.on ? "pass.ends" : "happy.starts")}{" "}
          <span className="inline-block w-[9ch] text-right font-bold tabular-nums">
            {cd?.clock ?? "--:--:--"}
          </span>
        </p>
      </div>
    </div>
  );
}
