export default function PageHead({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-6">
      <h1 className="font-display text-3xl font-bold tracking-tightish text-coal">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-husk">{subtitle}</p>}
    </header>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="rounded-md border border-dashed border-seam bg-card/50 px-6 py-16 text-center">
      <p className="font-display text-lg text-coal">{title}</p>
      {hint && <p className="mt-1 text-sm text-husk">{hint}</p>}
    </div>
  );
}
