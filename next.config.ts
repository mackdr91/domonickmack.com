/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Next.js configuration enabling standalone Docker builds and Three.js transpilation.
 */

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  transpilePackages: ['three'],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
