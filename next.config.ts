import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Browser-only MVP: generates static pages for inexpensive static hosting.
  output: "export",
  images: { unoptimized: true }
};

export default nextConfig;
