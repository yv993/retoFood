/**
 * The builder's burger: which picture goes where.
 * Numbers are in the pictures' own pixels (patty = 1060 wide); the page scales
 * the whole stack at once, so the layers never drift apart.
 */
const SIZE: Record<string, [number, number]> = {
  "base-bun": [1000, 361],
  "base-noir": [1000, 361],
  "base-lettuce": [1080, 228],
  "bun-brioche": [1010, 398],
  "bun-noir": [1010, 398],
  "bun-sesame": [1010, 453],
  "bun-lettuce": [1090, 549],
  "patty-angus": [1060, 348],
  "patty-bean": [1060, 348],
  "patty-chicken": [1120, 299],
  "patty-double": [1062, 504],
  "top-avocado": [1140, 211],
  "top-bacon": [1120, 275],
  "top-egg": [1120, 434],
  "top-jalapeno": [1140, 243],
  "top-mushroom": [1140, 228],
  "top-onion": [1090, 214],
  "top-rings": [1060, 353],
};
const size = (f: string): [number, number] =>
  SIZE[f] ?? [1130, 349]; // the cheeses share one shape
/** Width, height, and how far the longest run hangs below the sauce's edge. */
const SAUCE: Record<string, [number, number, number]> = {
  house: [960, 421, 143],
  aioli: [936, 396, 108],
  bbq: [923, 398, 133],
  truffle: [959, 411, 121],
  harissa: [933, 378, 97],
};

/** Flat things go low, tall things go on top. */
const TOPPING_ORDER = ["avocado", "mushroom", "onion", "jalapeno", "bacon", "egg", "rings"];
/** How far the next layer sits above this topping. */
const RISE: Record<string, number> = { avocado: 48, mushroom: 60, onion: 46, jalapeno: 46, bacon: 62, egg: 90, rings: 205 };

export interface Layer {
  id: string;
  file: string;
  w: number;
  bottom: number;
}

export interface Choice {
  bun: string;
  patty: string;
  cheese: string;
  toppings: string[];
  sauce: string;
}

/** Tallest stack that still clears the lamp, in picture pixels. */
const ROOM = 1130;

export function burgerStack(c: Choice): { layers: Layer[]; fit: number } {
  const layers: Layer[] = [];
  const put = (id: string, file: string, bottom: number) => {
    layers.push({ id, file, w: size(file)[0], bottom });
  };
  const base = c.bun === "lettuce" ? "base-lettuce" : c.bun === "noir" ? "base-noir" : "base-bun";
  put("base", base, 0);

  let y = base === "base-lettuce" ? 70 : 118;
  put("patty", `patty-${c.patty}`, y);
  const pattyTop = c.patty === "double" ? 270 : c.patty === "chicken" ? 95 : 110;

  if (c.cheese !== "none") {
    y += pattyTop;
    put("cheese", `cheese-${c.cheese}`, y);
    y += 125;
  } else {
    y += pattyTop + 78;
  }
  for (const id of TOPPING_ORDER) {
    if (!c.toppings.includes(id)) continue;
    put(id, `top-${id}`, y);
    y += RISE[id];
  }
  const [w, , drop] = SAUCE[c.sauce];
  layers.push({ id: "sauce", file: `sauce-${c.sauce}`, w, bottom: y - drop });
  y += 72;
  const bun = `bun-${c.bun}`;
  put("bun", bun, y);

  return { layers, fit: Math.min(1, ROOM / (y + size(bun)[1])) };
}

/** A burger without its top bun, to show what one extra looks like in place. */
export function openBurger(file: string): Layer[] {
  const files: [string, number][] = [["base-bun", 0], ["patty-angus", 118]];
  if (file !== "patty-angus") files.push([file, file.startsWith("cheese") ? 228 : 300]);
  else files.push([file, 236]);
  return files.map(([f, bottom], n) => ({ id: `${n}`, file: f, w: size(f)[0], bottom }));
}
