export default function Loading() {
  return (
    <div className="min-h-svh px-4 pt-14 sm:px-8 xl:px-14" aria-hidden>
      <div className="h-[clamp(3.6rem,10vw,10rem)] w-1/2 animate-pulse rounded bg-kraft" />
      <div className="mt-10 grid animate-pulse grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => <div key={i} className="aspect-[4/3] rounded bg-kraft" />)}
      </div>
    </div>
  );
}
