import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import MenuExplorer from "@/components/sections/MenuExplorer";
import { T } from "@/components/providers/LangProvider";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full BurgerHouse menu: burgers, starters, sides, milkshakes, drinks and dessert. Filter by course, meat-free or spicy. Prices in Armenian dram.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHeader title={<T k="menu.title" />} />
      <MenuExplorer />
    </>
  );
}
