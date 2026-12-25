import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_ITEMS, getMenuItemBySlug, isCutout, unsplash, BLUR, dram } from "@/lib/site";
import { T } from "@/components/providers/LangProvider";
import DishShelf, { ShelfDish } from "@/components/ui/DishShelf";
import OpenBurger from "@/components/ui/OpenBurger";
import SafeImage from "@/components/ui/SafeImage";
import DietBadge from "@/components/ui/DietBadge";
import SpiceLevel from "@/components/ui/SpiceLevel";
import ItemOrderPanel from "@/components/ui/ItemOrderPanel";
import { ChevronLeft } from "@/components/ui/icons";

type Params = { params: Promise<{ slug: string }> };

// Only the prerendered item slugs are valid — anything else 404s with a 404 status.
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ITEMS.map(({ item }) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const found = getMenuItemBySlug(slug);
  if (!found) return { title: "Item not found" };
  const { item } = found;
  const description = item.desc ?? `${item.name}, BurgerHouse, Yerevan.`;
  const og = unsplash(item.img, 1200);
  return {
    title: item.name,
    description,
    alternates: { canonical: `/menu/${item.slug}` },
    openGraph: {
      title: `${item.name} · BurgerHouse Yerevan`,
      description,
      images: [{ url: og, width: 1200, height: 800, alt: item.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.name,
      description,
      images: [og],
    },
  };
}

export default async function ItemPage({ params }: Params) {
  const { slug } = await params;
  const found = getMenuItemBySlug(slug);
  if (!found) notFound();
  const { item, category } = found;
  const underLamp = isCutout(item.img);
  const related = ALL_ITEMS.filter(
    (f) => f.category.id === category.id && f.item.slug !== item.slug,
  ).slice(0, 4);

  return (
    <article>
      <div className="dish">
        {underLamp ? (
          <div data-detail-hero className="dish-pic pass">
            <div className="pass-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pass/pass-wide.webp" alt="" className="pass-bg" fetchPriority="high" />
              <div className="pass-dish">
                {item.img.startsWith("layers/") ? (
                  <OpenBurger img={item.img} className="aspect-[3/2] w-full" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img data-dish src={unsplash(item.img)} alt={item.name} fetchPriority="high" className="w-full" />
                )}
                {!item.img.startsWith("dish/sauce") && <span className="steam" aria-hidden><i /><i /><i /></span>}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pass/lamp.webp" alt="" className="pass-lamp" />
            <div className="pass-cone" aria-hidden />
          </div>
        ) : (
          <div data-detail-hero className="dish-pic bg-kraft">
            <SafeImage
              data-dish
              src={unsplash(item.img, 1600)}
              alt={item.name}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 58vw"
              placeholder="blur"
              blurDataURL={BLUR}
              className="object-cover"
            />
          </div>
        )}

        <div className="px-4 pb-14 pt-6 sm:px-10 lg:py-10 xl:px-14">
          <Link href={`/menu#${category.id}`} className="inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold hover:underline">
            <ChevronLeft width={20} height={20} /> <T k="item.back" />
          </Link>
          <h1 lang="en" className="mt-2 font-display text-[clamp(3.6rem,7vw,7.6rem)] leading-[.84]">{item.name}</h1>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1 font-ticket text-[16px]">
            <span className="text-3xl font-bold">{dram(item.price)}</span>
            {item.prepTime && <span><T k="item.min" vars={{ n: item.prepTime.replace(/\s*min$/, "") }} /></span>}
            {item.calories != null && <span><T k="item.kcal" vars={{ n: item.calories }} /></span>}
          </p>
          {item.desc && <p className="mt-4 max-w-xl text-xl leading-snug text-bark">{item.desc}</p>}
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[17px] font-semibold text-tile">
            {item.tags?.map((tag) => <DietBadge key={tag} tag={tag} />)}
            {!!item.spice && <SpiceLevel level={item.spice} />}
          </div>

          {item.ingredients && item.ingredients.length > 1 && (
            <>
              <h2 className="mt-8 font-display text-4xl"><T k="item.inside" /></h2>
              <p className="mt-2 max-w-xl text-lg leading-relaxed text-bark">{item.ingredients.join(", ")}.</p>
            </>
          )}
          <p className="mt-3 text-lg text-bark">
            {item.allergens?.length ? (
              <><strong className="text-coal"><T k="item.contains" />:</strong> {item.allergens.join(", ")}.</>
            ) : (
              <T k="item.noAllergens" />
            )}
          </p>

          <ItemOrderPanel item={item} />
        </div>
      </div>

      {related.length > 0 && (
        <section className={isCutout(related[0].item.img) ? "tile-wall text-milk" : "px-4 py-14 sm:px-8 xl:px-14"}>
          <h2 className={`font-display text-6xl sm:text-7xl ${isCutout(related[0].item.img) ? "px-4 pt-14 sm:px-8 xl:px-14" : ""}`}>
            <T k="item.also" />
          </h2>
          <div className="mt-6">
            {isCutout(related[0].item.img) ? (
              <DishShelf>{related.map(({ item: r }) => <ShelfDish key={r.slug} item={r} />)}</DishShelf>
            ) : (
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {related.map(({ item: r }) => (
                  <Link key={r.slug} href={`/menu/${r.slug}`} className="zoom group">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded bg-kraft">
                      <SafeImage src={unsplash(r.img, 700)} alt="" fill sizes="(max-width: 1023px) 50vw, 25vw" placeholder="blur" blurDataURL={BLUR} className="object-cover" />
                    </span>
                    <span lang="en" className="mt-2.5 block font-display text-3xl leading-none group-hover:underline">{r.name}</span>
                    <span className="mt-1 block font-ticket text-[15px]">{dram(r.price)}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </article>
  );
}
