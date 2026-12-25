import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CartView from "@/components/cart/CartView";
import { T } from "@/components/providers/LangProvider";

export const metadata: Metadata = {
  title: "Your order",
  description: "Review your BurgerHouse order before checkout.",
  alternates: { canonical: "/cart" },
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <PageHeader title={<T k="cart.title" />} />
      <section className="px-4 pb-24 sm:px-8 xl:px-14"><CartView /></section>
    </>
  );
}
