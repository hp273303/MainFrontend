import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      { hostname: "api.campaignnova.com", protocol: "https" },
    ],
  },
};

export default nextConfig;
