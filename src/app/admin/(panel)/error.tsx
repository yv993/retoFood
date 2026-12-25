"use client";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-md border border-pepper/40 bg-pepper/10 p-8 text-center">
      <h2 className="font-display text-xl text-coal">Something went wrong</h2>
      <p className="mt-2 text-sm text-bark">Couldn&rsquo;t load this data. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="btn-primary mt-5 inline-flex cursor-pointer items-center rounded px-6 py-3 text-sm font-bold"
      >
        Retry
      </button>
    </div>
  );
}
