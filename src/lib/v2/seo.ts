import type { Metadata } from 'next'

import { BRAND_NAME } from './brand'

// One place that builds a route's metadata, so every page gets the same set:
// title, a description within 160 characters, a canonical URL, Open Graph and
// a large Twitter card. Next.js replaces the layout's openGraph object instead
// of merging it, so each page has to send the full set, image included.

/** The fallback share image (public/og-default.png, 1200 × 630). */
export const DEFAULT_OG_IMAGE = { url: '/og-default.png', width: 1200, height: 630, alt: BRAND_NAME }

/** For a route whose content does not exist: the 404 page renders, so it gets the 404 title. */
export const NOT_FOUND_METADATA: Metadata = { title: 'Page not found', robots: { index: false } }

const DESCRIPTION_MAX = 160

/** Cuts text to 160 characters at the last sentence or word end, for fallback descriptions. */
export function clipDescription(text: string | null | undefined): string | undefined {
  const t = text?.replace(/\s+/g, ' ').trim()
  if (!t) return undefined
  if (t.length <= DESCRIPTION_MAX) return t
  const cut = t.slice(0, DESCRIPTION_MAX)
  const sentence = cut.lastIndexOf('. ')
  if (sentence > 80) return cut.slice(0, sentence + 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '')}.`
}

type PageMeta = {
  /** The page title; the layout template adds "| Revnator". */
  title?: string | null
  /** Use the title as-is, without the template (the home page). */
  absoluteTitle?: boolean
  description?: string | null
  /** The canonical path, e.g. "/platform/pipeline". */
  path: string
  /** A share image URL from the CMS; the default image is used without one. */
  image?: string | null
  type?: 'website' | 'article'
  publishedTime?: string | null
  noIndex?: boolean
}

export function pageMetadata(p: PageMeta): Metadata {
  const title = p.title?.trim() || undefined
  const description = clipDescription(p.description)
  const images = [p.image ? { url: p.image, width: 1200, height: 630 } : DEFAULT_OG_IMAGE]
  const ogTitle = title && !p.absoluteTitle ? `${title} | ${BRAND_NAME}` : title
  return {
    ...(title && { title: p.absoluteTitle ? { absolute: title } : title }),
    ...(description && { description }),
    alternates: { canonical: p.path },
    openGraph: {
      type: p.type ?? 'website',
      siteName: BRAND_NAME,
      url: p.path,
      ...(ogTitle && { title: ogTitle }),
      ...(description && { description }),
      ...(p.type === 'article' && p.publishedTime ? { publishedTime: p.publishedTime } : {}),
      images,
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@revnator',
      ...(ogTitle && { title: ogTitle }),
      ...(description && { description }),
      images: images.map((i) => i.url),
    },
    ...(p.noIndex && { robots: { index: false } }),
  }
}
