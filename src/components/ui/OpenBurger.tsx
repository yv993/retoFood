import { openBurger } from "@/lib/burgerStack";
import { cn } from "@/lib/cn";

/** Bottom bun, patty and one more layer (`layers/top-bacon` and the like). */
export default function OpenBurger({ img, className }: { img: string; className?: string }) {
  return (
    <span className={cn("open-burger block", className)} aria-hidden>
      {openBurger(img.replace("layers/", "")).map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={l.id}
          src={`/pass/layers/${l.file}.webp`}
          alt=""
          loading="lazy"
          style={{ "--w": l.w, "--b": l.bottom } as React.CSSProperties}
        />
      ))}
    </span>
  );
}
