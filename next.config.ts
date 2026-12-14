import type { NextConfig } from "next";

// Na Vercel o site roda normalmente (com atualização a cada hora).
// No GitHub Pages (workflow define GITHUB_PAGES=true) ele é exportado como
// HTML estático; BASE_PATH é o nome do repositório (vazio em usuario.github.io).
const paraPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = paraPages
  ? {
      output: "export",
      basePath,
      images: { unoptimized: true },
      trailingSlash: true,
    }
  : {};

export default nextConfig;
