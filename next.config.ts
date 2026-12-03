import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Deux mises en page racines (français et anglais) : la 404 des adresses
    // inconnues est donc définie une seule fois, dans app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
