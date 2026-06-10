import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow cross-origin dev requests from the Ona exposed-port host.
  // Next.js 16 blocks these by default and offers no CLI flag, so the host
  // is supplied at runtime via the ALLOWED_DEV_ORIGIN env var.
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGIN
    ? [process.env.ALLOWED_DEV_ORIGIN]
    : [],
};

export default nextConfig;
