import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root (a stray lockfile exists above this directory).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
