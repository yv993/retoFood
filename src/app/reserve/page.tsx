import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ReservationForm from "@/components/ui/ReservationForm";
import VisitInfo from "@/components/ui/VisitInfo";
import Faq from "@/components/ui/Faq";
import { T } from "@/components/providers/LangProvider";

export const metadata: Metadata = {
  title: "Book a table",
  description: "Book a table at BurgerHouse on Saryan Street, Yerevan: pick the day, the time and how many of you are coming.",
  alternates: { canonical: "/reserve" },
};

export default function ReservePage() {
  return (
    <>
      <PageHeader title={<T k="reserve.title" />} subtitle={<T k="reserve.sub" />} />
      <section className="px-4 pb-20 sm:px-8 xl:px-14"><ReservationForm /></section>
      <section className="grid gap-14 *:min-w-0 bg-card px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 xl:px-14">
        <VisitInfo />
        <div>
          <h2 className="mb-6 font-display text-5xl sm:text-6xl"><T k="faq.title" /></h2>
          <Faq />
        </div>
      </section>
    </>
  );
}
