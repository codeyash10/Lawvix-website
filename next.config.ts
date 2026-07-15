import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Static HTML export — replaces the removed `next export` command
  output: "export",
  // So /privacy and /terms work on static hosts (privacy/index.html)
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
