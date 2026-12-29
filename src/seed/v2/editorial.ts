/**
 * The editorial and positioning pass over long-form content (blog posts, doc
 * sections, doc pages, news articles), as a function the launch migration and
 * `npm run editorial:v2` share. The text rules live in
 * src/scripts/editorial-text.ts and src/scripts/positioning-text.ts.
 *
 * - Em dashes become colons or commas; titles and headings get sentence case.
 * - "Sales OS" becomes the revenue operating system, Revnator's "AI SDR" is
 *   Revenue Intelligence, module names are the current ones, trial wording
 *   becomes the early-access offer.
 * - The eight "sales operating system" posts get new slugs and titles; the
 *   old slugs redirect (redirects.ts).
 * - v1 launch announcements with unverifiable figures go to draft.
 *
 * It matches on text, so a second run changes nothing.
 */
import type { CollectionSlug } from 'payload'

import { fixBody, fixHeading, fixTitle, type TextOptions } from '../../scripts/editorial-text'
import { META, fixPositioning, fixTags, findPost } from '../../scripts/positioning-text'

export const EDITORIAL_COLLECTIONS: CollectionSlug[] = ['blog-posts', 'doc-sections', 'doc-pages', 'news-articles']

type Node = { type?: string; text?: string; tag?: string; children?: Node[]; [k: string]: unknown }

/** A rewrite applied after the editorial rules; 	itle is true for titles and headings. */
export type Post = (s: string, title: boolean) => string

/** Called with each rich-text string that changed (for verbose output). */
export type OnText = (before: string, after: string, heading: boolean) => void

/**
 * Rewrite every text node. `post` runs on the result (the launch figure edits).
 */
export function fixRich(node: Node, o: TextOptions, post: Post, onText?: OnText, inHeading = false): Node {
  const heading = inHeading || node.type === 'heading'
  const next: Node = { ...node }
  if (typeof node.text === 'string' && node.type === 'text') {
    next.text = post(fixPositioning(heading ? fixHeading(node.text, o) : fixBody(node.text, o)), heading)
    if (onText && next.text !== node.text) onText(node.text, String(next.text), heading)
  }
  if (Array.isArray(node.children)) next.children = node.children.map((c) => fixRich(c, o, post, onText, heading))
  if (node.root && typeof node.root === 'object') next.root = fixRich(node.root as Node, o, post, onText)
  // Blocks inside rich text (banners, calls to action) carry their own rich
  // text under `fields`. Code blocks are left exactly as written.
  if (node.type === 'block' && node.fields && typeof node.fields === 'object') {
    const fields = node.fields as Record<string, unknown>
    if (fields.blockType !== 'code') {
      next.fields = Object.fromEntries(
        Object.entries(fields).map(([k, v]) => [k, v && typeof v === 'object' && 'root' in v ? fixRich(v as Node, o, post, onText) : v]),
      )
    }
  }
  return next
}

const TITLE_FIELDS = ['title', 'metaTitle']
const BODY_FIELDS = ['excerpt', 'summary', 'description', 'metaDescription', 'authorBio']
const RICH_FIELDS = ['body', 'content']

/** Posts about AI SDRs as a product category: "AI SDR" there is the topic, not Revnator's module. */
const CATEGORY_POSTS = new Set(['what-is-ai-sdr', 'ai-for-sales-2026'])

/** v1 launch announcements with unverifiable figures and the retired positioning. */
export const TO_DRAFT: Partial<Record<CollectionSlug, string[]>> = {
  'news-articles': ['revnator-launches-ai-sdr-module'],
}

/** The fields of one document that change. `post` runs on every string after the editorial rules. */
export function fixDoc(
  doc: Record<string, unknown>,
  collection: CollectionSlug,
  post: Post = (s) => s,
  onText?: OnText,
): Record<string, unknown> {
  const o: TextOptions = { category: CATEGORY_POSTS.has(String(doc.slug)) }
  const title = (s: string) => post(fixPositioning(fixTitle(s, o)), true)
  const body = (s: string) => post(fixPositioning(fixBody(s, o)), false)
  const data: Record<string, unknown> = {}
  for (const k of TITLE_FIELDS) if (typeof doc[k] === 'string') data[k] = title(doc[k] as string)
  for (const k of BODY_FIELDS) if (typeof doc[k] === 'string') data[k] = body(doc[k] as string)
  for (const k of RICH_FIELDS) if (doc[k] && typeof doc[k] === 'object') data[k] = fixRich(doc[k] as Node, o, post, onText)
  const meta = doc.meta as Record<string, unknown> | undefined
  if (meta && typeof meta === 'object') {
    data.meta = {
      ...meta,
      ...(typeof meta.title === 'string' ? { title: title(meta.title) } : {}),
      ...(typeof meta.description === 'string' ? { description: body(meta.description) } : {}),
    }
  }
  if (collection === 'blog-posts') {
    // Posts that change identity (positioning-text.ts) take their fields as written there.
    const post = findPost(String(doc.slug))
    const extra = { ...(post ?? {}), ...(META[String(doc.slug)] ?? {}) }
    if (extra.slug) data.slug = extra.slug
    if (extra.title) data.title = title(extra.title)
    if (extra.excerpt) data.excerpt = body(extra.excerpt)
    if (extra.metaTitle || extra.metaDescription) {
      data.meta = {
        ...((data.meta as Record<string, unknown>) ?? meta ?? {}),
        ...(extra.metaTitle ? { title: title(extra.metaTitle) } : {}),
        ...(extra.metaDescription ? { description: body(extra.metaDescription) } : {}),
      }
    }
    if (Array.isArray(doc.tags)) {
      const old = doc.tags as { id?: string; text: string }[]
      const texts = extra.tags ?? fixTags(old.map((t) => t.text))
      const ids = new Map(old.map((t) => [t.text, t.id]))
      // Tags that stay keep their row id, so the admin history reads cleanly.
      data.tags = texts.map((text) => (ids.get(text) ? { id: ids.get(text), text } : { text }))
    }
  }
  // Only the fields that changed.
  return Object.fromEntries(Object.entries(data).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(doc[k])))
}
