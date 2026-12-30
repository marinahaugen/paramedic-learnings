import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Next.js from writing its own AGENTS.md and from stopping coding agents with upgrade reminders.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
