import type { NextConfig } from "next";

// Near-duplicate SEO pages folded into one canonical page each (same search intent).
const MERGED: [string, string][] = [
  ["vibe-coding-workshop-for-product-management", "vibe-coding-for-product-managers"],
  ["vibe-coding-for-product-lead", "vibe-coding-for-product-managers"],
  ["ai-coding-workshop-for-product-manager", "vibe-coding-for-product-managers"],
  ["ai-coding-training-for-pm", "ai-coding-training-for-product-managers"],
  ["ai-coding-bootcamp-for-ops-manager", "ai-coding-training-for-operations-manager"],
  ["vibe-coding-program-online", "ai-coding-course-online"],
];

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
  },
  async redirects() {
    return MERGED.map(([from, to]) => ({ source: `/for/${from}`, destination: `/for/${to}`, permanent: true }));
  },
};

export default nextConfig;
