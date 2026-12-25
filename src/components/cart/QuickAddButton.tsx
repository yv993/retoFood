"use client";

import { useCart, type AddPayload } from "@/lib/cart";
import { useToast } from "@/components/ui/ToastProvider";
import { useLang } from "@/components/providers/LangProvider";
import { flyToCart } from "@/lib/flyToCart";
import { Plus } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** Small "+" button on a dish. Adds 1 to cart without navigating. */
export default function QuickAddButton({
  payload,
  className,
  label,
}: {
  payload: AddPayload;
  className?: string;
  /** Show the words instead of the plus sign. */
  label?: boolean;
}) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const { t } = useLang();

  return (
    <button
      type="button"
      aria-label={`${t("cta.add")}: ${payload.name}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(payload);
        toast({ title: t("cart.added"), desc: payload.name });
        const img = e.currentTarget
          .closest("[data-card]")
          ?.querySelector("img") as HTMLElement | null;
        flyToCart(img);
      }}
      className={cn(
        "btn-primary grid h-12 w-12 shrink-0 cursor-pointer place-items-center",
        className,
      )}
    >
      {label ? <span className="text-lg font-bold">{t("cta.add")}</span> : <Plus width={24} height={24} />}
    </button>
  );
}
