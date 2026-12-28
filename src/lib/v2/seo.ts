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

/** Cuts text to 160 characters at the last sentence, clause or word end, for fallback descriptions. */
export function clipDescription(text: string | null | undefined): string | undefined {
  const t = text?.replace(/\s+/g, ' ').trim()
  if (!t) return undefined
  if (t.length <= DESCRIPTION_MAX) return t
  const cut = t.slice(0, DESCRIPTION_MAX)
  const sentence = cut.lastIndexOf('. ')
  if (sentence > 80) return cut.slice(0, sentence + 1)
  const clause = cut.lastIndexOf(', ')
  if (clause > 80) return `${cut.slice(0, clause)}.`
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '')}.`
}

/** The CMS description unless it is a stub (under DESCRIPTION_MIN) and a longer fallback exists. */
export function preferDescription(meta: string | null | undefined, fallback: string | null | undefined): string | undefined {
  const m = meta?.trim()
  const f = fallback?.trim()
  if (m && (m.length >= DESCRIPTION_MIN || !f || f.length <= m.length)) return m
  return f || m || undefined
}

/** Descriptions shorter than this read as stubs in search results. */
export const DESCRIPTION_MIN = 100

/**
 * The opening paragraphs of a Lexical rich-text value as plain text, up to
 * about 160 characters, for fallback descriptions. Headings and lists are
 * skipped so the text reads as prose.
 */
export function richTextLead(data: unknown): string | undefined {
  const textOf = (node: unknown): string => {
    if (!node || typeof node !== 'object') return ''
    const n = node as { text?: unknown; children?: unknown }
    if (typeof n.text === 'string') return n.text
    return Array.isArray(n.children) ? n.children.map(textOf).join('') : ''
  }
  const root = (data as { root?: { children?: unknown } } | null)?.root
  if (!root || !Array.isArray(root.children)) return undefined
  let out = ''
  for (const child of root.children) {
    if ((child as { type?: unknown })?.type !== 'paragraph') continue
    const t = textOf(child).trim()
    if (!t) continue
    out = out ? `${out} ${t}` : t
    if (out.length >= DESCRIPTION_MAX) break
  }
  return out || undefined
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

const TITLE_MAX = 60

export function pageMetadata(p: PageMeta): Metadata {
  const title = p.title?.trim() || undefined
  const description = clipDescription(p.description)
  const images = [p.image ? { url: p.image, width: 1200, height: 630 } : DEFAULT_OG_IMAGE]
  // Drop the "| Revnator" suffix when it would push the title past 60
  // characters, so long CMS titles are not cut off in search results.
  const suffixed = title ? `${title} | ${BRAND_NAME}` : undefined
  const absolute = p.absoluteTitle || (suffixed !== undefined && suffixed.length > TITLE_MAX)
  const ogTitle = title && !absolute ? suffixed : title
  return {
    ...(title && { title: absolute ? { absolute: title } : title }),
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
