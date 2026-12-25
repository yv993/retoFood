"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import OpenBurger from "@/components/ui/OpenBurger";
import SafeImage from "@/components/ui/SafeImage";
import DietBadge from "@/components/ui/DietBadge";
import QuickAddButton from "@/components/cart/QuickAddButton";
import { dram, unsplash, type MenuItem } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Dishes standing side by side on one steel shelf. The shelf is continuous at
 *  every width because each dish brings its own piece of it. */
export default function DishShelf({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap">{children}</div>;
}

export function ShelfDish({
  item,
  big,
  note,
  price = item.price,
  was,
  name = item.name,
}: {
  item: MenuItem;
  big?: boolean;
  note?: ReactNode;
  price?: number;
  was?: number;
  name?: string;
}) {
  const href = `/menu/${item.slug}`;
  return (
    <article data-card className={cn("shelf-cell group", big && "is-big")}>
      <Link href={href} tabIndex={-1} aria-hidden className="shelf-photo">
        {item.img.startsWith("layers/") ? (
          <OpenBurger img={item.img} className="shelf-img max-w-[330px]" />
        ) : (
          <SafeImage
            src={unsplash(item.img)}
            alt=""
            width={900}
            height={760}
            sizes="(max-width: 767px) 50vw, 30vw"
            loading={big ? "eager" : "lazy"}
            className="shelf-img"
          />
        )}
      </Link>
      <div className="shelf-edge" aria-hidden />
      <div className="flex flex-1 flex-col bg-night px-4 pb-7 pt-4 sm:px-6 shelf-text">
        <div className="flex items-start justify-between gap-3">
          <h3 lang="en" className="font-display text-[2rem] leading-[.9] sm:text-[2.6rem]">
            <Link href={href} className="tap hover:text-cheese">{name}</Link>
          </h3>
          <QuickAddButton payload={{ slug: item.slug, name, img: item.img, price }} className="max-sm:hidden" />
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-4 font-ticket text-[17px] font-semibold text-cheese">
          {dram(price)}
          {was && <s className="text-[15px] font-normal text-oat">{dram(was)}</s>}
        </p>
        {item.desc && <p className="mt-2 text-[17px] leading-snug text-oat max-sm:hidden">{item.desc}</p>}
        {note}
        <div className="mb-auto mt-2 flex flex-wrap gap-x-4 text-milk">
          {item.tags?.map((tag) => <DietBadge key={tag} tag={tag} />)}
        </div>
        <QuickAddButton payload={{ slug: item.slug, name, img: item.img, price }} label className="mt-3 w-full sm:hidden" />
      </div>
    </article>
  );
}
