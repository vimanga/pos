// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Output standalone for Docker deployments
  // output: 'standalone',

  // Strict mode for better development experience
  reactStrictMode: true,

  // Security headers (also set in middleware)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },

  // Experimental features
  experimental: {
    // Enable server actions (enabled by default in Next 15)
  },
};

export default nextConfig;
