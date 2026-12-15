import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  agentRules: false,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false
  }
};

export default nextConfig;
