import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)
import { redirects } from './redirects'

const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.__NEXT_PRIVATE_ORIGIN || 'http://localhost:3000'

// The public address of this environment's R2 bucket (a custom domain such as
// media.revnator.com, or a pub-….r2.dev address). next/image only optimises
// images from hosts listed here, so uploaded screenshots and covers need it.
const mediaHost = (() => {
  try {
    return process.env.CLOUDFLARE_R2_PUBLIC_URL ? new URL(process.env.CLOUDFLARE_R2_PUBLIC_URL).hostname : null
  } catch {
    return null
  }
})()

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
    // ImageMedia asks for 80; every quality used must be listed.
    qualities: [75, 80],
    formats: ['image/avif', 'image/webp'],
    // Uploaded files never change under the same name (src/collections/Media.ts), so
    // optimised copies can be cached for a long time.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', '') as 'http' | 'https',
        }
      }),
      ...(mediaHost ? [{ hostname: mediaHost, protocol: 'https' as const }] : []),
      { hostname: '*.r2.dev', protocol: 'https' },
      { hostname: '*.revnator.com', protocol: 'https' },
      {
        hostname: '*.r2.cloudflarestorage.com',
        protocol: 'https',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  reactStrictMode: true,
  redirects,
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
