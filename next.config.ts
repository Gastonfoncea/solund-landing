import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* AVIF primero, WebP de respaldo: las capturas son PNG grandes. */
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
