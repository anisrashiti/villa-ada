import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // The site has two root layouts (sq and en), so unmatched URLs need one shared 404.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
