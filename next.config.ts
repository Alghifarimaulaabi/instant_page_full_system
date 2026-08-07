import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["runnri.local"],

  experimental: {
    serverActions: {
      allowedOrigins: ["runnri.local:3000", "localhost:3000"],
    },
  },
};

export default nextConfig;