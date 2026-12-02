import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  devIndicators: false,
  experimental: {
    typedEnv: true,
  },
  images: {
    qualities: [75, 100],
    unoptimized: true,
  },
  reactCompiler: true,
  transpilePackages: ['@teispace/next-themes'],
  turbopack: {
    rules: {
      '*.css': {
        as: '*.css',
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
  typedRoutes: true,
}

const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
