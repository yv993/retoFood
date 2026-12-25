import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import { SITE, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you order from or use the BurgerHouse website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Service" subtitle={`Last updated: ${LEGAL.updated}`} />
      <section className="px-4 pb-24 sm:px-8 xl:px-14">
        <div className="max-w-3xl">
          <Prose>
            <p>
              {SITE.name} is a concept project, not a real restaurant. The rules below show how
              ordering would work. Nothing you order or book here is cooked, held or charged.
            </p>
            <h2>Orders &amp; payment</h2>
            <ul>
              <li>All prices are shown in Armenian Dram (֏) and include applicable VAT where stated.</li>
              <li>You place an order on this site and pay <strong>cash on delivery</strong> or <strong>at the restaurant</strong> on collection. An order is a request that we confirm by phone or email; if online card payment is enabled in future, orders paid that way are confirmed on payment.</li>
              <li>We may refuse or cancel an order (e.g. items unavailable) and, where you have already paid, refund you in full.</li>
              <li>Delivery times and fees are estimates and may vary.</li>
            </ul>
            <h2>Reservations</h2>
            <p>
              Reservation requests are confirmed by our team and are subject to availability.
              Submitting a request does not guarantee a table until we confirm.
            </p>
            <h2>Allergens</h2>
            <p>
              Please read our <Link href="/allergens">allergen information</Link> and tell staff
              about allergies before ordering. Dishes are prepared in a kitchen that handles
              gluten, dairy, egg, nuts and other allergens.
            </p>
          </Prose>
        </div>
      </section>
    </>
  );
}
