import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow Ona exposed-port hosts to reach the dev server. Browser requests
  // arrive via the runner domain (<port>--<env-id>.<runner-domain>), not
  // localhost, so the dev server's cross-origin check must permit them.
  allowedDevOrigins: ["*.flex.doptig.cloud"],
};

export default nextConfig;
