import { updateStatus } from "@/app/admin/(panel)/actions";

/** Inline status changer — posts the unified server action (no client JS). */
export default function StatusForm({
  model,
  id,
  current,
  statuses,
}: {
  model: string;
  id: string;
  current: string;
  statuses: readonly string[];
}) {
  return (
    <form action={updateStatus} className="flex items-center gap-2">
      <input type="hidden" name="model" value={model} />
      <input type="hidden" name="id" value={id} />
      <label className="sr-only" htmlFor={`status-${id}`}>
        Update status
      </label>
      <select
        id={`status-${id}`}
        name="status"
        defaultValue={current}
        className="rounded-lg border border-seam bg-card px-2.5 py-1.5 text-sm text-coal capitalize [color-scheme:dark] focus:border-coal focus:outline-none"
      >
        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="cursor-pointer rounded-lg border border-seam px-3 py-1.5 text-sm font-semibold text-bark transition-colors hover:border-coal hover:text-tile"
      >
        Save
      </button>
    </form>
  );
}
