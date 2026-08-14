import type { NextConfig } from "next";

const onaExposedHost = process.env.ONA_EXPOSED_HOST;

const nextConfig: NextConfig = {
  allowedDevOrigins: onaExposedHost ? [onaExposedHost] : [],
};

export default nextConfig;
