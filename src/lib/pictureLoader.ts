"use client";

// Points every next/image at a ready-made file from scripts/pictures.mjs
// instead of Vercel's on-the-fly conversion, which stops at a monthly limit.
//
// The address says .webp; browsers that read AVIF get that instead (the
// rewrite in next.config.ts). In `next dev` the original file is shown.
export default function pictureLoader({ src, width }: { src: string; width: number }): string {
  // a photo unsplash() has no copy of here: Unsplash makes the size itself
  if (src.startsWith("https://images.unsplash.com/")) return src.replace(/([?&]w=)\d+/, `$1${width}`);
  const m = src.match(/^\/(?:pass\/)?(img|dish|layers)\/([^/]+)\.(?:jpe?g|png|webp)$/i);
  if (!m || process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/pics/${m[1]}/${m[2]}-${width}.webp`;
}
