import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Allow LAN / tunnel clients to load Next.js dev assets (_next/*)
  allowedDevOrigins: [
    "192.168.110.63",
    "127.0.0.1",
    "*.trycloudflare.com",
    "*.loca.lt",
  ],
};

export default nextConfig;
