import type { ReactNode } from "react";

/** Inner-page title: painted-sign capitals on butcher paper. */
export default function PageHeader({
  title,
  subtitle,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <section className="px-4 pb-8 pt-12 sm:px-8 sm:pb-12 sm:pt-16 xl:px-14">
      <h1 className="font-display text-[clamp(min(3.6rem,15.5vw),11vw,11.5rem)] text-coal hy:text-[clamp(min(2.8rem,11.5vw),7.6vw,8rem)]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-xl leading-snug text-bark sm:text-2xl">{subtitle}</p>
      )}
    </section>
  );
}
