"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BUILDER, BUILDER_BASE_PRICE, dram } from "@/lib/site";
import { burgerStack } from "@/lib/burgerStack";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { type AddPayload } from "@/lib/cart";
import { useLang } from "@/components/providers/LangProvider";
import { cn } from "@/lib/cn";

/** Short names for the picture tiles; the ticket prints the full ones. */
const SHORT: Record<string, string> = {
  brioche: "Brioche", sesame: "Sesame", noir: "Noir", lettuce: "Lettuce",
  angus: "Angus", double: "Double", chicken: "Chicken", bean: "Black bean",
  cheddar: "Cheddar", gruyere: "Gruyère", pepperjack: "Pepper jack", gouda: "Gouda", none: "None",
  bacon: "Bacon", avocado: "Avocado", onion: "Onion", jalapeno: "Jalapeño", mushroom: "Mushroom", rings: "Rings", egg: "Egg",
  house: "House", aioli: "Aioli", bbq: "BBQ", truffle: "Truffle", harissa: "Harissa",
};
const FILE: Record<string, string> = { bun: "bun", patty: "patty", cheese: "cheese", toppings: "top", sauce: "sauce" };

type Phase = "still" | "wait" | "go" | "done";

export default function BurgerBuilder() {
  const { t } = useLang();
  const [bun, setBun] = useState(BUILDER[0].options[0].id);
  const [patty, setPatty] = useState(BUILDER[1].options[0].id);
  const [cheese, setCheese] = useState(BUILDER[2].options[0].id);
  const [toppings, setToppings] = useState<string[]>(["bacon"]);
  const [sauce, setSauce] = useState(BUILDER[4].options[0].id);
  const root = useRef<HTMLElement>(null);

  // The burger comes together the first time the section is on screen.
  const [phase, setPhase] = useState<Phase>("still");
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const raf = requestAnimationFrame(() => setPhase("wait"));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setPhase("go");
        timer = setTimeout(() => setPhase("done"), 1500);
        io.disconnect();
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  const { layers, fit } = useMemo(
    () => burgerStack({ bun, patty, cheese, toppings, sauce }),
    [bun, patty, cheese, toppings, sauce],
  );

  const option = (step: number, id: string) => BUILDER[step].options.find((o) => o.id === id)!;
  const chosen = [
    option(0, bun),
    option(1, patty),
    ...(cheese !== "none" ? [option(2, cheese)] : []),
    ...toppings.map((id) => option(3, id)),
    option(4, sauce),
  ];
  const total = BUILDER_BASE_PRICE + chosen.reduce((s, o) => s + o.price, 0);

  const getPayload = (): AddPayload => ({
    slug: "custom-burger",
    name: "Build Your Own Burger",
    img: "dish/classic",
    price: total,
    qty: 1,
    addons: chosen.map((o) => ({ name: o.name, price: 0 })),
  });
  const flyFrom = () => document.querySelector<HTMLElement>("[data-builder-visual]");

  const steps = [
    { value: bun, set: setBun },
    { value: patty, set: setPatty },
    { value: cheese, set: setCheese },
    { set: (id: string) => setToppings((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id])) },
    { value: sauce, set: setSauce },
  ];

  return (
    <section id="builder" ref={root} className="builder scroll-mt-(--rail-h)">
      <div className="pass build-pass">
        <div className="pass-stage" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pass/pass-wide.webp" alt="" loading="lazy" className="pass-bg" />
          <div data-builder-visual className={cn("stack", phase === "wait" && "is-waiting", phase === "done" && "is-settled")} style={{ "--fit": fit } as React.CSSProperties}>
            {layers.map((l, n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${l.file}-${phase === "go" || phase === "done" ? "live" : "still"}`}
                src={`/pass/layers/${l.file}.webp`}
                alt=""
                className={cn((phase === "go" || phase === "done") && l.id !== "base" && "layer-in")}
                style={{ "--w": l.w, "--b": l.bottom, "--n": n } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pass/lamp.webp" alt="" loading="lazy" className="pass-lamp" />
        <div className="pass-cone" aria-hidden />
        <h2 className="build-title font-display">{t("build.title")}</h2>

        <aside className="ticket build-ticket">
          <div className="ticket-torn px-5 pb-7 pt-9 font-ticket text-sm leading-relaxed" aria-live="polite">
            <div className="flex justify-between">
              <span>{t("build.ticket")}</span>
              <span>×1</span>
            </div>
            <div className="mt-3 flex justify-between">
              <span>{t("build.base")}</span>
              <span>{BUILDER_BASE_PRICE.toLocaleString("en-US")}</span>
            </div>
            {chosen.map((o) => (
              <div key={o.id} className="print-line flex justify-between gap-3">
                <span>{o.name}</span>
                {o.price > 0 && <span>{o.price.toLocaleString("en-US")}</span>}
              </div>
            ))}
            <div className="mt-3 flex items-baseline justify-between border-t-2 border-dashed border-coal pt-2.5 text-lg font-bold">
              <span>{t("build.total")}</span>
              <span>{dram(total)}</span>
            </div>
            <AddToCartButton getPayload={getPayload} flyFrom={flyFrom} className="btn-coal mt-3.5 w-full font-sans" />
          </div>
        </aside>
      </div>

      <div className="build-options">
        {BUILDER.map((step, i) => (
          <fieldset key={step.id} className="min-w-0">
            <legend className="mb-2 flex items-baseline gap-2.5 font-display text-[1.9rem] leading-none">
              {t(`build.${step.id}`)}
              {step.multiple && (
                <span className="font-sans text-base font-medium normal-case tracking-normal text-husk">{t("build.any")}</span>
              )}
            </legend>
            <div className={cn("build-grid", step.multiple && "is-many")}>
              {step.options.map((o) => {
                const on = step.multiple ? toppings.includes(o.id) : steps[i].value === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    aria-label={`${o.name}${o.price ? `, +${dram(o.price)}` : ""}`}
                    onClick={() => steps[i].set(o.id)}
                    className="build-option"
                  >
                    {o.id !== "none" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/pass/layers/${FILE[step.id]}-${o.id}.webp`} alt="" loading="lazy" />
                    ) : (
                      <span className="grid flex-1 place-items-center text-3xl font-light leading-none text-husk" aria-hidden>
                        –
                      </span>
                    )}
                    <span>{SHORT[o.id] ?? o.name}</span>
                    <em>{o.price ? `+${o.price}` : "\u00a0"}</em>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {/* Phones and tablets: the total stays in reach while choosing. */}
      <div className="build-bar">
        <span className="font-ticket text-xl font-bold">{dram(total)}</span>
        <AddToCartButton getPayload={getPayload} flyFrom={flyFrom} className="flex-1" />
      </div>
    </section>
  );
}
