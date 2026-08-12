import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root so a stray lockfile above this directory doesn't
  // get inferred as the project root.
  outputFileTracingRoot: path.join(__dirname),
  images: {
    // Source imagery is served from the original design's CDN.
    remotePatterns: [
      { protocol: "https", hostname: "framerusercontent.com", pathname: "/**" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
