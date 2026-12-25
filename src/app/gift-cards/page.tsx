import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import GiftCard from "@/components/ui/GiftCard";
import { T } from "@/components/providers/LangProvider";

export const metadata: Metadata = {
  title: "Gift cards",
  description: "BurgerHouse gift cards: choose an amount in Armenian dram and add it to your order.",
  alternates: { canonical: "/gift-cards" },
};

export default function GiftCardsPage() {
  return (
    <>
      <PageHeader title={<T k="gift.title" />} subtitle={<T k="gift.sub" />} />
      <section className="px-4 pb-20 sm:px-8 xl:px-14">
        <GiftCard />
        <p className="mt-14 text-xl">
          <T k="gift.bulk" />{" "}
          <Link href="/contact" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"><T k="contact.title" /></Link>
        </p>
      </section>
    </>
  );
}
