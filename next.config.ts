import type { NextConfig } from "next";

// 只有部署到 GitHub Pages 時才匯出成靜態網站，本機開發不受影響
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = "/practice2";

const pagesConfig: NextConfig = {
  output: "export",
  // 靜態匯出不支援 PPR，部署時關閉這兩項
  cacheComponents: false,
  partialPrefetching: false,
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // GitHub Pages 沒有圖片最佳化伺服器，直接使用原始圖檔
  images: { loader: "custom", loaderFile: "./src/lib/pages-image-loader.ts" },
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isGitHubPages ? pagesConfig : {}),
};

export default nextConfig;
