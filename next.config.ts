import type { NextConfig } from "next";

const nextConfig: NextConfig = {
      output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api-journal.sciencelib.uz',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'journal.sciencelib.uz',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'dev-s3.ilmiy1.uz',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
