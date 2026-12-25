import type { ReactNode } from "react";

/** Shared prose styling for legal / long-form pages (butcher paper). */
export default function Prose({ children }: { children: ReactNode }) {
  return (
    <div
      lang="en"
      className="space-y-4 text-lg leading-relaxed text-bark [&_a]:font-semibold [&_a]:text-tile [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-5xl [&_h2]:text-coal [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:text-coal [&_li]:marker:text-tile [&_strong]:text-coal [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6"
    >
      {children}
    </div>
  );
}
