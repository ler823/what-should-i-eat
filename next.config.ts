import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kwblqtqcbsbmyhokbcjn.supabase.co",
      },
    ],
  },
};

export default nextConfig;
