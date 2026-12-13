import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root (a stray lockfile higher up the disk can confuse it).
  turbopack: { root: __dirname },

  // English lives at "/" and Gujarati at "/gu". Both are built from the
  // app/[lang] route; this rewrite serves the English page at the root.
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
};

export default nextConfig;
