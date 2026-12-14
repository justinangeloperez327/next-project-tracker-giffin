import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The phone layout has a bottom tab bar, so keep the dev badge out of it.
  devIndicators: { position: "top-left" },
};

export default nextConfig;
