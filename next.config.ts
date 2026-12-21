import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // YouTube poster frames, used when a case study has no poster of its own.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
};

export default nextConfig;
