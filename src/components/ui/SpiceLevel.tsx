"use client";

import { useLang } from "@/components/providers/LangProvider";
import { Flame } from "@/components/ui/icons";

/** One to three flames and the word for it. */
export default function SpiceLevel({ level }: { level: 0 | 1 | 2 | 3 }) {
  const { t } = useLang();
  return (
    <span className="inline-flex items-center gap-1">
      {Array.from({ length: level }, (_, i) => (
        <Flame key={i} width={17} height={17} aria-hidden className="text-pepper" />
      ))}
      {t(`item.spice${level}`)}
    </span>
  );
}
