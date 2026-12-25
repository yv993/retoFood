import { COMBO, HAPPY_HOUR, deliveryFeeFor, getMenuItemBySlug } from "@/lib/site";

/** The part of an order line the offers look at; cart lines and priced lines both fit. */
export interface OfferLine {
  slug: string;
  qty: number;
  /** one piece without its extras, in dram */
  price: number;
  addons: { price: number }[];
}

export interface Offers {
  /** dram taken off by the happy hour */
  happy: number;
  /** dram taken off by combos */
  combo: number;
  combos: number;
}

const VAT_RATE = 0.2;
const DAY = 86_400_000;
const MINUTE = 60_000;
/** Yerevan is UTC+4 all year. The restaurant's clock decides, not the guest's. */
const YEREVAN = 4 * 60 * MINUTE;

/** Is the happy hour on, and how long until it ends or next begins (ms)? */
export function happyHour(at: number): { on: boolean; left: number } {
  const local = at + YEREVAN;
  const midnight = Math.floor(local / DAY) * DAY;
  for (let d = 0; d <= 7; d++) {
    const day = midnight + d * DAY;
    if (!HAPPY_HOUR.days.includes(new Date(day).getUTCDay())) continue;
    const start = day + HAPPY_HOUR.start * MINUTE;
    const end = day + HAPPY_HOUR.end * MINUTE;
    if (local < start) return { on: false, left: start - local };
    if (local < end) return { on: true, left: end - local };
  }
  return { on: false, left: DAY };
}

/**
 * What the two advertised offers take off an order.
 * Happy hour: 20% off burgers and milkshakes, extras included.
 * Combo: a signature burger, fries and a craft drink for one price; extras are paid on top.
 * One burger never gets both: a combo is only made where it saves the guest more.
 */
export function offersFor(lines: OfferLine[], happyNow: boolean): Offers {
  const burgers: { price: number; happy: number }[] = [];
  const fries: number[] = [];
  const drinks: number[] = [];
  let happy = 0;

  for (const l of lines) {
    const category = l.slug === "custom-burger" ? "burgers" : getMenuItemBySlug(l.slug)?.category.id;
    const unit = l.price + l.addons.reduce((s, a) => s + a.price, 0);
    const off =
      happyNow && (category === "burgers" || category === "milkshakes")
        ? Math.round((unit * HAPPY_HOUR.percent) / 100)
        : 0;
    happy += off * l.qty;
    for (let i = 0; i < l.qty; i++) {
      if (category === "burgers" && l.slug !== "custom-burger") burgers.push({ price: l.price, happy: off });
      else if (COMBO.fries.includes(l.slug)) fries.push(l.price);
      else if (category === "drinks") drinks.push(l.price);
    }
  }

  // Dearest first on every side, so each next combo saves less than the one before.
  burgers.sort((a, b) => b.price - b.happy - (a.price - a.happy));
  fries.sort((a, b) => b - a);
  drinks.sort((a, b) => b - a);
  let combo = 0;
  let combos = 0;
  while (combos < Math.min(burgers.length, fries.length, drinks.length)) {
    const b = burgers[combos];
    const saves = b.price + fries[combos] + drinks[combos] - COMBO.now;
    if (saves <= b.happy) break;
    combo += saves;
    happy -= b.happy;
    combos++;
  }
  return { happy, combo, combos };
}

export const foodSum = (lines: OfferLine[]) =>
  lines.reduce((s, l) => s + (l.price + l.addons.reduce((x, a) => x + a.price, 0)) * l.qty, 0);

/** The whole sum, worked out once for the checkout page and once more on the server. */
export function orderTotals(
  lines: OfferLine[],
  { happyNow, fulfillment, tip }: { happyNow: boolean; fulfillment: string; tip: number },
) {
  const subtotal = foodSum(lines);
  const offers = offersFor(lines, happyNow);
  const food = subtotal - offers.happy - offers.combo;
  // Free delivery counts the menu prices, so an offer never costs the guest the free delivery.
  const deliveryFee = deliveryFeeFor(subtotal, fulfillment);
  const tax = Math.round((food + deliveryFee) * VAT_RATE);
  return { subtotal, offers, food, deliveryFee, tax, total: food + deliveryFee + tax + tip };
}
