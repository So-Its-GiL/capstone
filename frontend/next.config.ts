import type { NextConfig } from "next";

// Static export: `npm run build` → plain HTML/CSS/JS sa `out/` folder.
// Pwedeng i-host kahit saan (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true }, // pre-optimized webp na lahat ng images
};

export default nextConfig;
