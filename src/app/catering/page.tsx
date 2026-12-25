import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Faq from "@/components/ui/Faq";
import CateringExperience from "@/components/catering/CateringExperience";
import { T } from "@/components/providers/LangProvider";
import { CATERING, SITE } from "@/lib/site";
import { Phone, WhatsApp, Download } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "BurgerHouse catering in Yerevan for ten guests or a hundred and fifty. Choose a menu, add what you need and see the price before you ask for a quote.",
  alternates: { canonical: "/catering" },
};

type SP = { searchParams: Promise<{ deposit?: string }> };

export default async function CateringPage({ searchParams }: SP) {
  const { deposit } = await searchParams;
  const btn = "inline-flex min-h-14 items-center gap-2.5 px-7 text-lg font-bold";

  return (
    <>
      {deposit === "success" && <p className="bg-cheese px-4 py-3 text-center text-lg font-semibold">Deposit received. We hold your date and confirm by email.</p>}
      {deposit === "cancel" && <p className="bg-card px-4 py-3 text-center text-lg font-semibold">Deposit cancelled, nothing was charged. You can still ask for a quote below.</p>}
      <PageHeader title={<T k="catering.title" />} subtitle={<T k="catering.sub" />} />

      <CateringExperience />

      <section className="bg-night px-4 py-16 text-milk sm:px-8 sm:py-24 xl:px-14">
        <h2 className="section-title font-display"><T k="catering.steps" /></h2>
        <ol lang="en" className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {CATERING.process.map((s) => (
            <li key={s.step} className="border-t-4 border-cheese pt-4">
              <h3 className="font-display text-4xl">{s.title}</h3>
              <p className="mt-2 text-lg leading-snug text-oat">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-12 *:min-w-0 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[2fr_3fr] xl:px-14">
        <div>
          <h2 className="font-display text-6xl sm:text-7xl"><T k="faq.title" /></h2>
          <p className="mt-4 max-w-md text-xl text-bark"><T k="catering.talk" /></p>
          <div className="mt-7 flex flex-col items-start gap-2.5">
            <a href={`tel:${SITE.contact.phoneHref}`} className={`btn-coal ${btn}`}><Phone width={20} height={20} aria-hidden /> {SITE.contact.phoneDisplay}</a>
            <a href={SITE.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={`btn-line ${btn}`}><WhatsApp width={20} height={20} aria-hidden /> WhatsApp</a>
            <a href={CATERING.menuPdf} target="_blank" rel="noopener noreferrer" className={`btn-line ${btn}`}><Download width={20} height={20} aria-hidden /> <T k="catering.pdf" /></a>
          </div>
        </div>
        <Faq items={CATERING.faqs} />
      </section>
    </>
  );
}
