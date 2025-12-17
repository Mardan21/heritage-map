import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fix the turbopack root directory warning
  turbopack: {
    root: __dirname,
  },
  // Transpile mapbox-gl for proper import
  transpilePackages: ['mapbox-gl'],
};

export default nextConfig;
