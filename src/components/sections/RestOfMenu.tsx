import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import ComboCallout from "@/components/ui/ComboCallout";
import { MENU, dram, unsplash, BLUR } from "@/lib/site";
import { T } from "@/components/providers/LangProvider";
import { cn } from "@/lib/cn";

/** Category -> the dish whose photo stands for it. */
const TILES = [
  { id: "sides", slug: "truffle-parmesan-fries", cls: "md:col-span-2 md:row-span-2" },
  { id: "starters", slug: "mozzarella-sticks", cls: "" },
  { id: "milkshakes", slug: "", cls: "" },
  { id: "sweet", slug: "burnt-basque-cheesecake", cls: "" },
  { id: "drinks", slug: "", cls: "" },
];

/** Everything that is not a burger: four doors into the menu and the combo ticket. */
export default function RestOfMenu() {
  return (
    <section id="menu" className="scroll-mt-20 px-4 py-16 sm:px-8 sm:py-24 xl:px-14">
      <h2 className="section-title font-display"><T k="rest.title" /></h2>
      <div className="mt-8 grid gap-3 sm:mt-10 md:gap-4 lg:grid-cols-[1fr_330px] lg:gap-10">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {TILES.map(({ id, slug, cls }) => {
            const cat = MENU.find((c) => c.id === id)!;
            const item = cat.items.find((i) => i.slug === slug) ?? cat.items[0];
            const from = Math.min(...cat.items.map((i) => i.price));
            return (
              <Link key={id} href={`/menu#${id}`} className={cn("zoom group flex flex-col max-md:first:col-span-2", cls)}>
                <span className="relative block min-h-44 flex-1 overflow-hidden rounded bg-kraft md:min-h-52">
                  <SafeImage
                    src={unsplash(item.img, 1100)}
                    alt=""
                    fill
                    sizes={cls ? "(max-width: 767px) 100vw, 45vw" : "(max-width: 767px) 50vw, 22vw"}
                    placeholder="blur"
                    blurDataURL={BLUR}
                    className="object-cover"
                  />
                </span>
                <span className="flex flex-wrap items-baseline justify-between gap-x-3 pb-2 pt-2.5">
                  <span className="font-display text-[2rem] leading-none hy:text-[1.35rem] hy:sm:text-3xl group-hover:underline sm:text-4xl"><T k={`cat.${id}`} /></span>
                  <span className="font-ticket text-[15px]"><T k="rest.from" vars={{ p: dram(from) }} /></span>
                </span>
              </Link>
            );
          })}
        </div>
        <div className="flex flex-col gap-6 max-lg:mt-4">
          <ComboCallout />
          <Link href="/menu" className="btn-coal inline-flex min-h-14 items-center justify-center px-8 text-xl font-bold">
            <T k="cta.fullMenu" />
          </Link>
        </div>
      </div>
    </section>
  );
}
