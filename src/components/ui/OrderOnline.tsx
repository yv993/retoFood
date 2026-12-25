"use client";

import { useEffect, useId, useRef, useState } from "react";
import { DELIVERY } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Bag, ArrowRight, CloseIcon } from "@/components/ui/icons";

type Variant = "gold" | "ghost" | "bar";

/**
 * Order-online disclosure. Renders a trigger button and a popover (desktop
 * dropdown / mobile bottom sheet) listing the delivery partners.
 */
export default function OrderOnline({
  label = "Order Online",
  variant = "gold",
  className,
  align = "right",
  up = false,
}: {
  label?: string;
  variant?: Variant;
  className?: string;
  /** Open above the button on wide screens (near the page end). */
  up?: boolean;
  align?: "right" | "left" | "center";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const triggerCls =
    variant === "gold"
      ? "btn-primary gap-2 rounded px-5 py-2.5 text-base font-bold"
      : variant === "ghost"
        ? "btn-line gap-2 rounded px-7 py-4 text-base font-semibold"
        : "flex min-h-11 w-full items-center justify-center gap-1.5 rounded border border-coal/40 bg-cheese/25 px-3 py-2.5 text-base font-bold text-tile";

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={panelId}
        className={cn(
          "inline-flex cursor-pointer items-center justify-center transition-all duration-200",
          triggerCls,
        )}
      >
        <Bag width={variant === "bar" ? 16 : 18} height={variant === "bar" ? 16 : 18} />
        {label}
      </button>

      {/* Mobile bottom sheet */}
      {open && (
        <div
          className="fixed inset-0 z-(--z-popover) bg-coal/60 sm:hidden"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}
      <div
        id={panelId}
        role="dialog"
        aria-label="Order online"
        aria-hidden={!open}
        className={cn(
          // Mobile: bottom sheet. Desktop: dropdown.
          "fade-mount fixed inset-x-0 bottom-0 z-(--z-popover) rounded-t-md border border-seam bg-card p-5 shadow-2xl shadow-black/50",
          "sm:absolute sm:inset-auto sm:w-80 sm:rounded-md",
          up ? "sm:bottom-full sm:mb-3" : "sm:top-full sm:mt-3",
          align === "right" && "sm:right-0",
          align === "left" && "sm:left-0",
          align === "center" && "sm:left-1/2 sm:-translate-x-1/2",
          open ? "shown toast-in" : "hidden",
        )}
        style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-seam text-husk hover:text-coal sm:hidden"
          >
            <CloseIcon width={16} height={16} />
          </button>
        </div>
        <ul className="space-y-2">
          {DELIVERY.partners.map((p) => (
            <li key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded border border-seam bg-paper px-4 py-3 transition-colors duration-200 hover:border-[var(--brand)]"
                style={{ ["--brand" as string]: p.color }}
              >
                <span className="flex items-center gap-3">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-lg font-display text-lg text-coal"
                    style={{ background: p.color }}
                    aria-hidden
                  >
                    {p.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold text-coal group-hover:text-[var(--brand)]">
                      {p.name}
                    </span>
                    <span className="text-sm text-husk">{p.eta}</span>
                  </span>
                </span>
                <ArrowRight
                  width={18}
                  height={18}
                  className="text-husk transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-sm text-husk">
          Opens the partner app in a new tab.
        </p>
      </div>
    </div>
  );
}
