import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // reto extra de la mision 2: ver en la terminal (cache hit) / (cache skip) de cada fetch
  logging: { fetches: { fullUrl: true } },
  // sin cacheComponents ni partialPrefetching: con ellos el build falla
  // al leer params fuera de <Suspense> (la trampa del tema 6)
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
