import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the Coder preview URL load the dev server's assets and HMR.
  allowedDevOrigins: ["*.coder.c1.workshop.cdr.dev"],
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
