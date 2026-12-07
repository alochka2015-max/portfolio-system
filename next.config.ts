import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Storybook uses relative paths, so it must be opened as a file inside
  // /storybook/. Next.js turns /storybook/ into /storybook first.
  async redirects() {
    return [
      { source: "/storybook", destination: "/storybook/index.html", permanent: false },
    ];
  },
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
