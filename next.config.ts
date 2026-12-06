import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera .next/standalone (server.js + node_modules mínimos) para la imagen Docker.
  output: "standalone",
  // No quitar la barra final: webScrapping exige POST /manga/ (sin barra redirige fuera del gateway).
  skipTrailingSlashRedirect: true,
  images: {
    // Portadas externas (sitio de origen) e imágenes servidas por el gateway.
    unoptimized: true,
  },
  // Solo para `next dev`: en Docker nginx resuelve /api antes de llegar a Next.
  async rewrites() {
    const gateway = process.env.GATEWAY_URL ?? "http://localhost:8002";
    return [
      // La primera conserva la barra final (`:path*` la descarta).
      { source: "/api/:path*/", destination: `${gateway}/api/:path*/` },
      { source: "/api/:path*", destination: `${gateway}/api/:path*` },
    ];
  },
};

export default nextConfig;
