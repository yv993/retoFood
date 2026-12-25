export default function AdminLoading() {
  return (
    <div className="animate-pulse">
      <div className="mb-6 h-9 w-48 rounded-lg bg-card" />
      <div className="mb-6 h-11 w-full rounded bg-card" />
      <div className="space-y-2 rounded-md border border-seam p-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-12 w-full rounded-lg bg-card" />
        ))}
      </div>
    </div>
  );
}
