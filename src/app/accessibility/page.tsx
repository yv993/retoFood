import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Prose from "@/components/ui/Prose";
import { SITE, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Our commitment to an accessible BurgerHouse website.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader title="Accessibility" subtitle={`Last updated: ${LEGAL.updated}`} />
      <section className="px-4 pb-24 sm:px-8 xl:px-14">
        <div className="max-w-3xl">
          <Prose>
            <p>
              We want everyone to be able to browse the menu and order with ease. We aim to meet{" "}
              <strong>WCAG 2.1 AA</strong> and keep improving.
            </p>
            <h2>What we&rsquo;ve built in</h2>
            <ul>
              <li>Everything works from the keyboard: menu, order panel, burger builder, forms and picture viewer. Focus is always visible.</li>
              <li>Page areas, form fields and icon buttons are named for screen readers.</li>
              <li>If your device asks for less motion, the scenes stand still and nothing slides.</li>
              <li>Buttons are at least 44 pixels high on a phone, and pages work down to 320 pixels wide.</li>
              <li>A skip link jumps straight to the content.</li>
            </ul>
            <h2>Found a barrier?</h2>
            <p>
              Tell us and we&rsquo;ll fix it. Email{" "}
              <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a> or call{" "}
              <a href={`tel:${SITE.contact.phoneHref}`}>{SITE.contact.phoneDisplay}</a>.
            </p>
          </Prose>
        </div>
      </section>
    </>
  );
}
