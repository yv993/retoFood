import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./scripts/picture-widths.mjs";

const nextConfig: NextConfig = {
  // Prisma is loaded lazily by src/lib/db.ts (only when DATABASE_URL is set);
  // keep it external so it's never bundled into server output.
  serverExternalPackages: ["@prisma/client", "prisma", "@prisma/extension-accelerate"],
  // Every size is made before the build by scripts/pictures.mjs and served as a
  // plain file: Vercel's own conversion stops at 5,000 a month on the free plan,
  // then answers 402 and the picture is missing.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/pictureLoader.ts",
    deviceSizes,
    imageSizes,
  },
  async rewrites() {
    return {
      // same address, lighter file, for every browser that can read AVIF
      beforeFiles: [
        {
          source: "/pics/:dir/:name.webp",
          has: [{ type: "header", key: "accept", value: ".*image/avif.*" }],
          destination: "/pics/:dir/:name.avif",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        // ready-made sizes; the address has no hash, so a changed picture shows within a day
        source: "/pics/:path*",
        headers: [
          // one address, two formats: caches must keep them apart
          { key: "Vary", value: "Accept" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
