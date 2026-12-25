import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import SafeImage from "@/components/ui/SafeImage";
import GalleryGrid from "@/components/ui/GalleryGrid";
import BeforeAfter from "@/components/ui/BeforeAfter";
import { T } from "@/components/providers/LangProvider";
import { unsplash, BLUR, GALLERY } from "@/lib/site";

export const metadata: Metadata = {
  title: "The kitchen",
  description: "What happens at BurgerHouse between your order and the bell: the ticket, the fire, the build and the lamp.",
  alternates: { canonical: "/about" },
};

/** Four stations, in the order a burger passes them. */
const STATIONS = [
  { k: "s1", img: "1766232272162-221a7a3dc874", cls: "bg-card" },
  { k: "s2", img: "1658078367143-1a24488f1704", cls: "bg-night text-milk" },
  { k: "s3", img: "1607013251379-e6eecfffe234", cls: "bg-cheese" },
  { k: "s4", img: "1764026614419-2a2797a8b412", cls: "bg-tile text-milk" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title={<T k="kitchen.pageTitle" />} subtitle={<T k="kitchen.pageSub" />} />

      <ol>
        {STATIONS.map(({ k, img, cls }) => (
          <li key={k} className={`station ${cls}`}>
            <div className="flex flex-col justify-center px-4 py-8 sm:px-8 xl:px-14">
              <h2 className="section-title font-display"><T k={`kitchen.${k}`} /></h2>
              <p className="mt-4 max-w-lg text-xl leading-snug sm:mt-6 sm:text-2xl"><T k={`kitchen.${k}b`} /></p>
            </div>
            <div className="relative">
              <SafeImage src={unsplash(img, 1600)} alt="" fill sizes="(max-width: 899px) 100vw, 60vw" placeholder="blur" blurDataURL={BLUR} className="object-cover" />
            </div>
          </li>
        ))}
      </ol>

      <section className="relative bg-paper px-4 py-16 sm:px-8 sm:py-24 xl:px-14">
        <h2 className="section-title mb-8 font-display"><T k="kitchen.slider" /></h2>
        <BeforeAfter />
      </section>

      <section className="relative bg-paper px-4 pb-20 sm:px-8 xl:px-14">
        <GalleryGrid images={GALLERY.slice(4, 9)} variant="preview" />
        <Link href="/gallery" className="btn-coal mt-6 inline-flex min-h-14 items-center px-8 text-xl font-bold"><T k="gallery.all" /></Link>
      </section>
    </>
  );
}
