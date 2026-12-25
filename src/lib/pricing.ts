import { BUILDER, BUILDER_BASE_PRICE, GIFT_AMOUNTS, dram, getMenuItemBySlug } from "@/lib/site";

/** What an order line really needs to say. Prices are never part of it. */
export interface LineRequest {
  slug: string;
  qty: number;
  /** names of the chosen extras */
  addons?: string[];
}

export interface PricedLine {
  slug: string;
  name: string;
  /** one piece without its extras, in dram */
  price: number;
  addons: { name: string; price: number }[];
  qty: number;
  /** one piece with its extras */
  unit: number;
}

function priceOf(slug: string, chosen: string[]): Omit<PricedLine, "qty" | "unit"> | null {
  if (new Set(chosen).size !== chosen.length) return null;

  if (slug === "custom-burger") {
    let price = BUILDER_BASE_PRICE;
    let known = 0;
    for (const step of BUILDER) {
      const picks = step.options.filter((o) => chosen.includes(o.name));
      known += picks.length;
      price += picks.reduce((s, o) => s + o.price, 0);
      // One bun, one patty, one sauce; the cheese may be left out.
      if (!step.multiple && (picks.length > 1 || (picks.length === 0 && step.id !== "cheese"))) return null;
    }
    if (known !== chosen.length) return null;
    return { slug, name: "Build Your Own Burger", price, addons: chosen.map((name) => ({ name, price: 0 })) };
  }

  const gift = GIFT_AMOUNTS.find((a) => slug === `gift-card-${a}`);
  if (gift) return chosen.length ? null : { slug, name: `Gift Card · ${dram(gift)}`, price: gift, addons: [] };

  const item = getMenuItemBySlug(slug)?.item;
  if (!item) return null;
  const addons: PricedLine["addons"] = [];
  for (const name of chosen) {
    const a = item.addons?.find((x) => x.name === name);
    if (!a) return null;
    addons.push({ name: a.name, price: a.price });
  }
  return { slug, name: item.name, price: item.price, addons };
}

/**
 * The one place that turns a request into prices, used by the cart in the
 * browser and by the server. Null when the dish or an extra is not on the menu.
 */
export function priceLine(req: LineRequest): PricedLine | null {
  if (typeof req?.slug !== "string") return null;
  const chosen = req.addons ?? [];
  if (!Array.isArray(chosen) || chosen.some((n) => typeof n !== "string")) return null;
  const p = priceOf(req.slug, chosen);
  if (!p) return null;
  const qty = Math.max(1, Math.min(99, Math.floor(Number(req.qty)) || 1));
  return { ...p, qty, unit: p.price + p.addons.reduce((s, a) => s + a.price, 0) };
}

/** Prices a whole order, or null if any line is not something we sell. */
export function priceOrder(lines: LineRequest[]): { lines: PricedLine[]; foodTotal: number } | null {
  if (!Array.isArray(lines) || lines.length === 0 || lines.length > 60) return null;
  const priced: PricedLine[] = [];
  for (const l of lines) {
    const p = priceLine(l);
    if (!p) return null;
    priced.push(p);
  }
  return { lines: priced, foodTotal: priced.reduce((s, p) => s + p.unit * p.qty, 0) };
}
