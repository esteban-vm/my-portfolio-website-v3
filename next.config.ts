import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['*.ouicu.app'],
  cacheComponents: true,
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
  partialPrefetching: true,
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
