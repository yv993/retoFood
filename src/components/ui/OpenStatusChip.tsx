"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "@/lib/hours";
import { useLang } from "@/components/providers/LangProvider";
import { cn } from "@/lib/cn";

/** Live "Open now / Closed" chip computed from opening hours (client-only). */
export default function OpenStatusChip({
  className,
  showDetail = true,
}: {
  className?: string;
  showDetail?: boolean;
}) {
  const [status, setStatus] = useState<OpenStatus | null>(null);
  const { t } = useLang();

  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const time = status?.detail.match(/\d\d:\d\d/)?.[0];
  return (
    <span role="status" className={cn("inline-flex min-h-7 items-center gap-2.5 font-semibold", className)}>
      <span
        className={cn(
          "h-3 w-3 rounded-full",
          !status ? "bg-seam" : status.open ? "bg-[#2f8a4e]" : "bg-pepper",
        )}
      />
      {status ? t(status.open ? "visit.open" : "visit.closed") : t("visit.hours")}
      {status && showDetail && time && (
        <span className="font-normal">
          {status.open ? "→" : "·"} {time}
        </span>
      )}
    </span>
  );
}
