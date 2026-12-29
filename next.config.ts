import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique : la construction échoue si une page a besoin d'un serveur.
  output: "export",
  // Les images sont préparées à l'avance, jamais optimisées à la volée par Vercel.
  images: { unoptimized: true },
};

export default nextConfig;
