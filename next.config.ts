import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["images.unsplash.com"],
  },
  devIndicators: {
    position: "bottom-right", // use a supported option; removed unsupported `buildActivity`
  },
};

export default nextConfig;
