import type { MetadataRoute } from 'next'

import { getServerSideURL } from '@/utilities/getURL'

/** Only production is indexed; dev, qual and deploy previews ask crawlers to stay out. */
export default function robots(): MetadataRoute.Robots {
  const base = getServerSideURL().replace(/\/$/, '')
  const production = process.env.CONTEXT ? process.env.CONTEXT === 'production' : base === 'https://revnator.com'
  if (!production) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/', '/api/', '/next/', '/contact/thanks'] }],
    sitemap: `${base}/sitemap.xml`,
  }
}
