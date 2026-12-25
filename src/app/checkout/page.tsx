import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CheckoutView from "@/components/cart/CheckoutView";
import { T } from "@/components/providers/LangProvider";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your BurgerHouse order.",
  alternates: { canonical: "/checkout" },
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title={<T k="checkout.title" />} subtitle={<T k="checkout.sub" />} />
      <section className="px-4 pb-24 sm:px-8 xl:px-14"><CheckoutView /></section>
    </>
  );
}
