import type { NextConfig } from 'next'

import { POSTS } from './src/scripts/positioning-text'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  return [
    internetExplorerRedirect,
    // The AI SDR module became Revenue Intelligence (December 2026).
    { source: '/platform/ai-sdr', destination: '/platform/revenue-intelligence', permanent: true },
    // The "sales operating system" posts became revenue operating system posts (December 2026).
    ...Object.entries(POSTS).map(([from, post]) => ({ source: `/blog/${from}`, destination: `/blog/${post.slug}`, permanent: true })),
  ]
}
