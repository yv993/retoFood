import Link from "next/link";
import { T } from "@/components/providers/LangProvider";

/** The empty pass: lamp on, nothing under it. */
export default function NotFound() {
  return (
    <section className="pass hero-pass">
      <div className="pass-stage has-tall" aria-hidden>
        <picture>
          <source media="(max-width: 767px)" srcSet="/pass/pass-tall.webp" />
          <img src="/pass/pass-wide.webp" alt="" className="pass-bg" />
        </picture>
      </div>
      <div className="hero-shade" aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/pass/lamp.webp" alt="" className="pass-lamp" />
      <div className="pass-cone" aria-hidden />
      <div className="absolute left-4 right-4 top-8 sm:left-8 sm:top-14 xl:left-14">
        <h1 className="section-title max-w-[6em] font-display"><T k="e404.title" /></h1>
        <p className="mt-5 text-xl sm:text-2xl"><T k="e404.sub" /></p>
        <Link href="/menu" className="btn-primary mt-7 inline-flex min-h-14 items-center px-8 text-xl font-bold"><T k="cta.fullMenu" /></Link>
      </div>
    </section>
  );
}
