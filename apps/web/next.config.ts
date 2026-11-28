import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { NextConfig } from 'next'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  output: 'standalone',
  agentRules: false,
  transpilePackages: ['@yechan/cms-types', '@yechan/theme', '@yechan/ui'],
  compiler: { emotion: true },
  outputFileTracingRoot: path.resolve(dirname, '../..'),
  turbopack: {
    root: path.resolve(dirname, '../..'),
  },
}

export default nextConfig
