import path from "node:path";
import type { NextConfig } from "next";

// Settings for Next.js, the tool that builds the site.
const nextConfig: NextConfig = {
  // Tells Next.js that this folder is the whole project.
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
