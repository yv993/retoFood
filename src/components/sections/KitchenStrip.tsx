import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import { T } from "@/components/providers/LangProvider";
import { BLUR, unsplash } from "@/lib/site";
import { ArrowRight } from "@/components/ui/icons";

/** The kitchen: real tickets on a real rail, and two ways further in. */
export default function KitchenStrip() {
  const link = "inline-flex min-h-11 items-center gap-2 text-xl font-bold underline decoration-cheese decoration-[3px] underline-offset-8 hover:text-cheese";
  return (
    <section id="story" className="grid bg-tiledk text-milk md:grid-cols-[1fr_1.15fr]">
      <div className="relative min-h-[70vw] md:min-h-[720px]">
        <SafeImage
          src={unsplash("1766232272162-221a7a3dc874")}
          alt="Order tickets hanging on the steel rail of a kitchen pass"
          fill
          sizes="(max-width: 767px) 100vw, 47vw"
          placeholder="blur"
          blurDataURL={BLUR}
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-end gap-7 px-4 py-14 sm:px-8 md:py-20 md:pl-14 xl:pl-20 xl:pr-14">
        <h2 className="section-title font-display"><T k="kitchen.title" /></h2>
        <p className="max-w-xl text-xl leading-relaxed text-oat sm:text-[1.4rem]"><T k="kitchen.body" /></p>
        <div className="flex flex-wrap gap-x-10 gap-y-2">
          <Link href="/about" className={link}><T k="kitchen.link" /> <ArrowRight width={20} height={20} /></Link>
          <Link href="/gallery" className={link}><T k="gallery.all" /> <ArrowRight width={20} height={20} /></Link>
        </div>
      </div>
    </section>
  );
}
