import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/ui/ContactForm";
import VisitInfo from "@/components/ui/VisitInfo";
import { T } from "@/components/providers/LangProvider";
import { SITE } from "@/lib/site";
import { Phone, Mail, WhatsApp, Telegram } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, email or message BurgerHouse in Yerevan, or send us a note from this page.",
  alternates: { canonical: "/contact" },
};

const WAYS = [
  { Icon: Phone, name: "", value: SITE.contact.phoneDisplay, href: `tel:${SITE.contact.phoneHref}` },
  { Icon: Mail, name: "", value: SITE.contact.email, href: `mailto:${SITE.contact.email}` },
  { Icon: WhatsApp, name: "", value: SITE.contact.whatsappDisplay, href: SITE.contact.whatsappHref },
  { Icon: Telegram, name: "Telegram", value: SITE.contact.telegramDisplay, href: SITE.contact.telegramHref },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title={<T k="contact.title" />} subtitle={<T k="contact.sub" />} />
      <section className="grid gap-14 *:min-w-0 px-4 pb-20 sm:px-8 lg:grid-cols-[1fr_1fr] xl:gap-24 xl:px-14">
        <ContactForm />
        <ul className="border-t-2 border-coal lg:-mt-2">
          {WAYS.map(({ Icon, name, value, href }) => (
            <li key={href} className="border-b-2 border-coal">
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex min-h-20 items-center gap-5 py-3 text-xl font-bold hover:bg-card sm:text-3xl"
              >
                <Icon width={28} height={28} aria-hidden className="shrink-0 text-tile" />
                <span className="min-w-0 break-words">{value}</span>
                {name && <span className="ml-auto text-lg font-normal text-bark">{name}</span>}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-card px-4 py-16 sm:px-8 xl:px-14"><VisitInfo /></section>
    </>
  );
}
