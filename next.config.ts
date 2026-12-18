import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // forbidden() / unauthorized() support - role mismatch hole 403 page dekhabe.
    authInterrupts: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // ImageBB upload-er por ei host theke image ashe.
        protocol: "https",
        hostname: "i.ibb.co",
      },
      {
        // External image source - HTTPS only.
        protocol: "https",
        hostname: "www.nuhivutu.co",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
