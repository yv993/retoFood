"use client";

import { useCart, type AddPayload } from "@/lib/cart";
import { useToast } from "@/components/ui/ToastProvider";
import { flyToCart } from "@/lib/flyToCart";
import { useLang } from "@/components/providers/LangProvider";
import { cn } from "@/lib/cn";

/** Primary "Add to order" button — adds to cart, toasts, and flies to the cart icon. */
export default function AddToCartButton({
  getPayload,
  label,
  className,
  flyFrom,
}: {
  getPayload: () => AddPayload;
  label?: string;
  className?: string;
  flyFrom?: () => HTMLElement | null;
}) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const { t } = useLang();

  return (
    <button
      type="button"
      onClick={() => {
        const p = getPayload();
        addItem(p);
        toast({
          title: t("cart.added"),
          desc: `${p.qty && p.qty > 1 ? `${p.qty} × ` : ""}${p.name}`,
        });
        flyToCart(flyFrom?.());
      }}
      className={cn(
        "btn-primary inline-flex cursor-pointer items-center justify-center gap-2 px-6 text-lg font-bold",
        className,
      )}
    >
      {label ?? t("cta.add")}
    </button>
  );
}
