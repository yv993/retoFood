import type { Metadata } from "next";
import { T } from "@/components/providers/LangProvider";
import PageHeader from "@/components/ui/PageHeader";
import { MENU } from "@/lib/site";

export const metadata: Metadata = {
  title: "Allergens",
  description:
    "Allergen and calorie information for every BurgerHouse dish. Always tell our team about allergies before ordering.",
  alternates: { canonical: "/allergens" },
};

export default function AllergensPage() {
  return (
    <>
      <PageHeader
        title={<T k="allergens.title" />}
        subtitle="One kitchen handles gluten, milk, egg, soy, nuts, mustard and sesame, so traces can travel. Tell us about any allergy before you order. Calories are approximate."
      />
      <section className="px-4 pb-24 sm:px-8 xl:px-14">
        <div className="gap-14 lg:columns-2">
          {MENU.map((cat) => (
            <table key={cat.id} className="mb-10 w-full break-inside-avoid text-left text-lg">
              <caption className="pb-2 text-left font-display text-4xl"><T k={`cat.${cat.id}`} /></caption>
              <thead className="border-b-2 border-coal text-base">
                <tr>
                  <th className="py-2 pr-4 font-semibold">Dish</th>
                  <th className="py-2 pr-4 font-semibold">Contains</th>
                  <th className="py-2 text-right font-semibold">kcal</th>
                </tr>
              </thead>
              <tbody>
                {cat.items.map((item) => (
                  <tr key={item.slug} className="border-b border-seam align-top">
                    <th scope="row" className="py-2.5 pr-4 font-semibold">{item.name}</th>
                    <td className="py-2.5 pr-4 text-bark">{item.allergens?.length ? item.allergens.join(", ") : "None of the major ones"}</td>
                    <td className="py-2.5 text-right font-ticket text-base">{item.calories ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </section>
    </>
  );
}
