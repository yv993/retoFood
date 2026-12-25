"use client";

import { SITE } from "@/lib/site";
import MapEmbed from "@/components/ui/MapEmbed";
import OpenStatusChip from "@/components/ui/OpenStatusChip";
import { useLang } from "@/components/providers/LangProvider";

/** Address, hours and phone in plain large type, with the map under it. */
export default function VisitInfo({ className }: { className?: string }) {
  const { t } = useLang();
  return (
    <div className={className}>
      <OpenStatusChip className="text-lg" />
      <dl className="mt-4 grid gap-x-10 gap-y-5 text-lg sm:grid-cols-2">
        <div>
          <dt className="text-husk">{t("visit.address")}</dt>
          <dd className="font-semibold">{SITE.contact.addressLine}</dd>
        </div>
        <div>
          <dt className="text-husk">{t("visit.phone")}</dt>
          <dd>
            <a href={`tel:${SITE.contact.phoneHref}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {SITE.contact.phoneDisplay}
            </a>
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-husk">{t("visit.hours")}</dt>
          <dd className="flex flex-wrap gap-x-8 font-semibold">
            <span>{t("visit.h1")} 11:00–23:00</span>
            <span>{t("visit.h2")} 11:00–01:00</span>
          </dd>
        </div>
      </dl>
      <MapEmbed className="mt-7" />
    </div>
  );
}
