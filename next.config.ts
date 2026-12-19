import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Scaffold default: Tailwind v4 through Turbopack rules instead of PostCSS.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
