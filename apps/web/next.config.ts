import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { NextConfig } from 'next'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const cmsPublicUrl = new URL(process.env.CMS_PUBLIC_URL ?? 'http://localhost:3001')

const nextConfig: NextConfig = {
  output: 'standalone',
  agentRules: false,
  transpilePackages: ['@yechan/cms-types', '@yechan/theme', '@yechan/ui'],
  compiler: { emotion: true },
  outputFileTracingRoot: path.resolve(dirname, '../..'),
  turbopack: {
    root: path.resolve(dirname, '../..'),
  },
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: cmsPublicUrl.protocol.replace(':', '') as 'http' | 'https',
        hostname: cmsPublicUrl.hostname,
        port: cmsPublicUrl.port,
        pathname: '/api/media/file/**',
      },
    ],
  },
}

export default nextConfig
