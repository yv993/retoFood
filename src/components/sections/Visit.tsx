import Link from "next/link";
import VisitInfo from "@/components/ui/VisitInfo";
import { SITE } from "@/lib/site";
import { T } from "@/components/providers/LangProvider";

export default function Visit() {
  return (
    <section id="visit" className="grid gap-x-16 gap-y-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 xl:px-14">
      <div className="flex flex-col items-start gap-6">
        <h2 className="visit-title font-display"><T k="visit.title" /></h2>
        <p className="max-w-lg text-xl leading-snug text-bark sm:text-2xl"><T k="visit.body" /></p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/reserve" className="btn-primary inline-flex min-h-14 items-center justify-center px-8 text-xl font-bold">
            <T k="cta.reserve" />
          </Link>
          <a href={`tel:${SITE.contact.phoneHref}`} className="btn-line inline-flex min-h-14 items-center justify-center px-8 text-xl font-bold">
            <T k="cta.call" />
          </a>
        </div>
      </div>
      <VisitInfo />
    </section>
  );
}
