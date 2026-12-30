// The widths every picture is saved in. next.config.ts and scripts/pictures.mjs
// both read this file, so the site can never ask for a size that was not made.
// These are Next's own defaults; 3840 is left out because no picture is wider
// than 2000 pixels, so it would be the same file as 2048.
export const deviceSizes = [640, 750, 828, 1080, 1200, 1920, 2048];
export const imageSizes = [32, 48, 64, 96, 128, 256, 384];
