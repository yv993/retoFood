import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ClearCart from "@/components/cart/ClearCart";
import { getOrder } from "@/lib/db";
import { dram } from "@/lib/site";
import { T } from "@/components/providers/LangProvider";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/success" },
};

type SP = { searchParams: Promise<{ ref?: string; session_id?: string }> };

const PAY_NEXT: Record<string, string> = {
  cash: "co.payCash",
  restaurant: "co.payRest",
  online: "co.payOnline",
};

export default async function CheckoutSuccessPage({ searchParams }: SP) {
  const { ref } = await searchParams;
  const order = ref ? await getOrder(ref) : undefined;

  return (
    <>
      <ClearCart />
      <PageHeader title={<T k="co.done" />} subtitle={<T k="co.doneSub" />} />
      <section className="px-4 pb-24 sm:px-8 xl:px-14">
        {order && (
          <div className="ticket ticket-feed max-w-lg">
            <div className="ticket-torn px-7 pb-10 pt-8 font-ticket text-base">
              <p lang="en" className="font-display text-5xl">{order.ref}</p>
              <p className="mt-1"><T k={order.fulfillment === "pickup" ? "co.pickup" : "co.delivery"} /></p>
              <ul className="mt-4 space-y-1.5 border-t-2 border-dashed border-seam pt-4">
                {order.lines.map((l, i) => (
                  <li key={i} className="flex justify-between gap-4">
                    <span>{l.price >= 0 ? `${l.qty} × ${l.name}` : l.name.startsWith("Happy hour") ? <T k="offer.happy" /> : l.name}</span>
                    <span className="whitespace-nowrap">{dram(l.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex justify-between border-t-2 border-dashed border-coal pt-4 text-2xl font-bold">
                <span><T k="build.total" /></span>
                <span>{dram(order.total)}</span>
              </p>
              <p className="mt-5 font-sans text-lg"><T k={PAY_NEXT[order.paymentMethod ?? "cash"] ?? "co.payCash"} /></p>
            </div>
          </div>
        )}
        <p className="mt-8 max-w-lg text-lg text-bark"><T k="concept.body" /></p>
        <Link href="/menu" className="btn-primary mt-6 inline-flex min-h-14 items-center px-8 text-xl font-bold"><T k="co.more" /></Link>
      </section>
    </>
  );
}
