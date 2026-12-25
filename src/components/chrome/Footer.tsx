"use client";

import Link from "next/link";
import { SITE, NAV_LINKS } from "@/lib/site";
import Year from "@/components/ui/Year";
import Newsletter from "@/components/ui/Newsletter";
import OrderOnline from "@/components/ui/OrderOnline";
import { useLang } from "@/components/providers/LangProvider";
import { Instagram, Facebook, TikTok, WhatsApp, Telegram } from "@/components/ui/icons";

const LEGAL = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookie-policy", label: "Cookies" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/allergens", label: "Allergens" },
];

export default function Footer() {
  const { t } = useLang();
  const socials = [
    { href: SITE.contact.social.instagram, label: "Instagram", Icon: Instagram },
    { href: SITE.contact.social.facebook, label: "Facebook", Icon: Facebook },
    { href: SITE.contact.social.tiktok, label: "TikTok", Icon: TikTok },
    { href: SITE.contact.whatsappHref, label: "WhatsApp", Icon: WhatsApp },
    { href: SITE.contact.telegramHref, label: "Telegram", Icon: Telegram },
  ];

  return (
    <footer className="relative bg-tiledk pb-28 text-milk md:pb-10">
      <div className="rail-bar" aria-hidden />
      <div className="px-4 sm:px-8 xl:px-14">
        <div className="grid gap-x-12 gap-y-10 *:min-w-0 lg:grid-cols-[330px_1fr_1.15fr] xl:gap-x-20">
          {/* The honest part, on a ticket nobody can miss. */}
          <div id="concept" className="ticket max-w-[330px] scroll-mt-28">
            <div className="ticket-torn px-6 pb-9 pt-10 font-ticket text-[15px] leading-relaxed">
              <p className="font-display text-4xl">{t("concept.title")}</p>
              <p className="mt-3">{t("concept.body")}</p>
            </div>
          </div>

          <nav aria-label="Footer" className="pt-2 lg:pt-12">
            <h2 className="font-display text-3xl">{t("footer.explore")}</h2>
            <div className="mt-3 grid grid-cols-2 gap-x-8 text-lg">
              {[...NAV_LINKS, { href: "/contact", key: "nav.contact" }, { href: "/", key: "nav.home" }].map((l) => (
                <Link key={l.href} href={l.href} className="flex min-h-11 items-center text-oat hover:text-cheese">
                  {t(l.key)}
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex flex-col gap-8 lg:pt-12">
            <Newsletter />
            <OrderOnline variant="ghost" align="left" up label={t("cta.apps")} className="self-start" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-milk/20 pt-5 text-base text-oat lg:flex-row lg:items-center lg:justify-between">
          <p>
            © <Year /> {SITE.name}, {SITE.contact.city}
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {LEGAL.map((l) => (
              <Link key={l.href} href={l.href} className="flex min-h-11 min-w-11 items-center hover:text-cheese">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="-ml-3 flex lg:-mr-3 lg:ml-0">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center hover:text-cheese"
              >
                <Icon width={21} height={21} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
