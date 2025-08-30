import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: process.env.B2_PUBLIC_URL ? new URL(process.env.B2_PUBLIC_URL).hostname : 'f005.backblazeb2.com',
      },
    ],
  },
}

export default nextConfig
