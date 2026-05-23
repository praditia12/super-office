import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // ganti dengan domain spesifik
      },
    ],
  },
  experimental: {},
};

export default nextConfig;
