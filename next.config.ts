import type { NextConfig } from "next";

// Deployed as a GitHub Pages project site: https://nullpratham.github.io/pratham-portfolio/
const repoBase = "/pratham-portfolio";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: repoBase,
  assetPrefix: repoBase,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: repoBase,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
