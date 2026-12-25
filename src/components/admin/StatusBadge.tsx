import { cn } from "@/lib/cn";

const TONES: Record<string, string> = {
  // greens
  confirmed: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  ready: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  completed: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  won: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  paid: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  active: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  seated: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  redeemed: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  // gold / in-progress
  preparing: "border-coal/40 bg-cheese/25 text-tile",
  quoted: "border-coal/40 bg-cheese/25 text-tile",
  // neutral / new
  received: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  requested: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  new: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  // red / terminal-negative
  cancelled: "border-pepper/40 bg-pepper/10 text-pepper",
  "no-show": "border-pepper/40 bg-pepper/10 text-pepper",
  lost: "border-pepper/40 bg-pepper/10 text-pepper",
  unsubscribed: "border-pepper/40 bg-pepper/10 text-pepper",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded border px-2.5 py-0.5 text-xs font-semibold capitalize",
        TONES[status] ?? "border-seam bg-card text-bark",
      )}
    >
      {status}
    </span>
  );
}
