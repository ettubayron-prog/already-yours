import type { NextConfig } from "next";
import { nyDay } from "./src/lib/dates";

const nextConfig: NextConfig = {
  output: "export",
  // The day the static HTML was built. In the browser the visitor's own day takes over.
  env: { BUILD_DAY: nyDay(new Date()) },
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
