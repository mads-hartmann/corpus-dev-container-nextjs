import type { NextConfig } from "next";

const exposedHost = process.env.ONA_EXPOSED_HOST;

const nextConfig: NextConfig = {
  allowedDevOrigins: exposedHost ? [exposedHost] : [],
};

export default nextConfig;
