import { FAQS, type Faq as FaqItem } from "@/lib/site";
import { Plus } from "@/components/ui/icons";

/** Questions as native disclosures: they work with the keyboard and without JavaScript. */
export default function Faq({ items = FAQS }: { items?: readonly FaqItem[] }) {
  return (
    <div className="border-t-2 border-coal">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group border-b-2 border-coal">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-xl font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus width={24} height={24} aria-hidden className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pb-6 text-lg leading-relaxed text-bark">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
