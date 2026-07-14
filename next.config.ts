import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/api/media/file/**',
      },
      // Add your production Payload CMS domain here when deploying
      {
        protocol: 'http',
        hostname: 'dashboard-vihantechno.manysphere.info',
        pathname: '/api/media/file/**',
      },
    ],
  },
};

export default nextConfig;