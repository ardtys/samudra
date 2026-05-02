import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow Next/Image to optimize the brand mark and any future external assets.
  // Currently all imagery is served from /public, so no remote patterns are
  // needed at build time.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
