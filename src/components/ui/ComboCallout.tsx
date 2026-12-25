import { COMBO, dram } from "@/lib/site";
import { T } from "@/components/providers/LangProvider";

/** The combo, printed as a ticket. */
export default function ComboCallout({ className }: { className?: string }) {
  return (
    <div className={`ticket ${className ?? ""}`}>
      <div className="ticket-torn px-6 pb-8 pt-8 font-ticket text-[15px]">
        <p><T k="combo.kicker" /></p>
        <h3 lang="en" className="mt-2 font-display text-5xl">{COMBO.title}</h3>
        <p className="mt-2 leading-relaxed">{COMBO.desc}</p>
        <div className="mt-4 flex items-baseline justify-between border-t-2 border-dashed border-coal pt-3 text-xl font-bold">
          <s className="text-base font-normal text-husk">{dram(COMBO.was)}</s>
          <span>{dram(COMBO.now)}</span>
        </div>
        <p className="mt-3 leading-relaxed"><T k="combo.how" /></p>
      </div>
    </div>
  );
}
