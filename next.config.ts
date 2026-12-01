import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Two root layouts (English at existing URLs, Swedish under /sv) need a
  // global 404 for URLs that match neither tree.
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 828, 1080, 1280, 1600, 2048, 2400],
    imageSizes: [96, 160, 210, 232, 320, 420],
  },
  poweredByHeader: false,
};

export default nextConfig;
