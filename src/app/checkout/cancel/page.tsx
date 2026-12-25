import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/providers/LangProvider";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Payment cancelled",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/cancel" },
};

export default function CheckoutCancelPage() {
  return (
    <>
      <PageHeader title={<T k="co.cancel" />} subtitle={<T k="co.cancelSub" />} />
      <section className="flex flex-wrap gap-3 px-4 pb-24 sm:px-8 xl:px-14">
        <Link href="/checkout" className="btn-primary inline-flex min-h-14 items-center px-8 text-xl font-bold"><T k="co.back" /></Link>
        <Link href="/menu" className="btn-line inline-flex min-h-14 items-center px-8 text-xl font-bold"><T k="cart.browse" /></Link>
      </section>
    </>
  );
}
