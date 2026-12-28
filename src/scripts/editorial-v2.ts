/**
 * Editorial pass over the long-form content the v1 seeds loaded: blog posts,
 * doc sections, doc pages and news articles.
 *
 *   npm run editorial:v2                      # dry run: prints what would change
 *   EDITORIAL_WRITE=1 npm run editorial:v2    # writes the changes
 *   EDITORIAL_VERBOSE=1 npm run editorial:v2  # lists every changed field
 *
 * What it changes, in every title, excerpt, summary, meta field and rich-text
 * text node:
 * - Em dashes and spaced hyphens used as dashes become colons (titles and
 *   headings) or commas (body text). PRODUCT.md and DESIGN.md allow neither.
 * - Title Case titles and headings become sentence case. Acronyms, product
 *   names and words with inner capitals (HubSpot, LinkedIn) keep their case.
 * - Retired product names become the current ones: "Sales OS" is the revenue
 *   platform, Revnator's "AI SDR" is Revenue Intelligence, and the v1 doc
 *   topics lose the "AI" headline (CLAUDE.md section 1).
 * - Trial wording becomes the early-access offer.
 * - Positioning (positioning-text.ts): the "sales operating system" posts
 *   become revenue operating system posts with new slugs (redirected in
 *   redirects.ts), plan and setup claims match the current offer, Revnator is
 *   never presented as an AI SDR, and module names are the current ones.
 *   Headings always get sentence case.
 *
 * Articles that announce v1 features as launched, with figures nobody can
 * verify, are set to draft rather than rewritten (hide, don't delete).
 *
 * It matches on text, so it can be run more than once. Personal branch only.
 */
import config from '@payload-config'
import { getPayload, type CollectionSlug } from 'payload'

import { fixBody, fixHeading, fixTitle, type TextOptions } from './editorial-text'
import { META, fixPositioning, fixTags, findPost, matched, EXACT } from './positioning-text'

if (process.env.PAYLOAD_DB_PUSH !== 'true') {
  console.error('editorial:v2 only runs against a personal database branch (PAYLOAD_DB_PUSH=true in .env.local).')
  process.exit(1)
}

// Flags come from the environment: `payload run` does not pass arguments on.
const WRITE = process.env.EDITORIAL_WRITE === '1'
const VERBOSE = process.env.EDITORIAL_VERBOSE === '1'

// ── Rich text ───────────────────────────────────────────────────────────

/** Changed rich-text strings, listed in verbose mode. */
const samples: string[] = []

type Node = { type?: string; text?: string; tag?: string; children?: Node[]; [k: string]: unknown }

function fixRich(node: Node, o: TextOptions, inHeading = false): Node {
  const heading = inHeading || node.type === 'heading'
  const next: Node = { ...node }
  if (typeof node.text === 'string' && node.type === 'text') {
    next.text = fixPositioning(heading ? fixHeading(node.text, o) : fixBody(node.text, o))
    if (VERBOSE && next.text !== node.text) {
      // Show the text around the first difference, not the start of the paragraph.
      const a = node.text
      const b = String(next.text)
      let i = 0
      while (i < a.length && a[i] === b[i]) i++
      const from = Math.max(0, i - 40)
      samples.push(`    ${heading ? 'h' : 'p'}: "…${a.slice(from, i + 110)}" → "…${b.slice(from, i + 150)}"`)
    }
  }
  if (Array.isArray(node.children)) next.children = node.children.map((c) => fixRich(c, o, heading))
  if (node.root && typeof node.root === 'object') next.root = fixRich(node.root as Node, o)
  // Blocks inside rich text (banners, calls to action) carry their own rich
  // text under `fields`. Code blocks are left exactly as written.
  if (node.type === 'block' && node.fields && typeof node.fields === 'object') {
    const fields = node.fields as Record<string, unknown>
    if (fields.blockType !== 'code') {
      next.fields = Object.fromEntries(
        Object.entries(fields).map(([k, v]) => [k, v && typeof v === 'object' && 'root' in v ? fixRich(v as Node, o) : v]),
      )
    }
  }
  return next
}

// ── Collections ─────────────────────────────────────────────────────────

const TITLE_FIELDS = ['title', 'metaTitle']
const BODY_FIELDS = ['excerpt', 'summary', 'description', 'metaDescription', 'authorBio']
const RICH_FIELDS = ['body', 'content']

/** Posts about AI SDRs as a product category: "AI SDR" there is the topic, not Revnator's module. */
const CATEGORY_POSTS = new Set(['what-is-ai-sdr', 'ai-for-sales-2026'])

/** v1 launch announcements with unverifiable figures and the retired positioning. */
const TO_DRAFT: Partial<Record<CollectionSlug, string[]>> = {
  'news-articles': ['revnator-launches-ai-sdr-module'],
}

function fixDoc(doc: Record<string, unknown>, collection: CollectionSlug): Record<string, unknown> {
  const o: TextOptions = { category: CATEGORY_POSTS.has(String(doc.slug)) }
  const title = (s: string) => fixPositioning(fixTitle(s, o))
  const body = (s: string) => fixPositioning(fixBody(s, o))
  const data: Record<string, unknown> = {}
  for (const k of TITLE_FIELDS) if (typeof doc[k] === 'string') data[k] = title(doc[k] as string)
  for (const k of BODY_FIELDS) if (typeof doc[k] === 'string') data[k] = body(doc[k] as string)
  for (const k of RICH_FIELDS) if (doc[k] && typeof doc[k] === 'object') data[k] = fixRich(doc[k] as Node, o)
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
    if (extra.title) data.title = extra.title
    if (extra.excerpt) data.excerpt = extra.excerpt
    if (extra.metaTitle || extra.metaDescription) {
      data.meta = {
        ...((data.meta as Record<string, unknown>) ?? meta ?? {}),
        ...(extra.metaTitle ? { title: extra.metaTitle } : {}),
        ...(extra.metaDescription ? { description: extra.metaDescription } : {}),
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

const preview = (v: unknown) => (typeof v === 'string' ? v : JSON.stringify(v)).slice(0, 110)

async function run(): Promise<void> {
  const payload = await getPayload({ config })
  const collections: CollectionSlug[] = ['blog-posts', 'doc-sections', 'doc-pages', 'news-articles']
  let total = 0

  for (const collection of collections) {
    const { docs } = await payload.find({ collection, limit: 1000, depth: 0, pagination: false, overrideAccess: true })
    let changed = 0
    for (const raw of docs) {
      const doc = raw as unknown as Record<string, unknown>
      const data = fixDoc(doc, collection)
      const draft = TO_DRAFT[collection]?.includes(String(doc.slug)) && doc.status === 'published'
      if (draft) data.status = 'draft'
      if (!Object.keys(data).length) continue
      changed++
      if (VERBOSE || changed <= 4 || draft) {
        for (const k of Object.keys(data)) {
          if (k === 'body' || k === 'content' || k === 'meta') continue
          console.log(`  ${collection}/${doc.slug} ${k}: "${preview(doc[k])}" → "${preview(data[k])}"`)
        }
      }
      if (WRITE) {
        await payload.update({
          collection,
          id: doc.id as number,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any -- generic patch across four collections
          data: data as any,
          overrideAccess: true,
          context: { disableRevalidate: true },
        })
      }
    }
    if (VERBOSE) console.log(samples.splice(0).join('\n'))
    console.log(`${collection}: ${changed} of ${docs.length} documents ${WRITE ? 'updated' : 'would change'}`)
    total += changed
  }
  // An exact replacement that found nothing is either done already or its
  // text is split across formatting; the second case needs a look.
  const unmatched = EXACT.map(([from]) => from).filter((from) => !matched.has(from))
  if (VERBOSE && unmatched.length) console.log(`Exact replacements with no match (${unmatched.length}):\n${unmatched.map((u) => `  - ${u.slice(0, 100)}`).join('\n')}`)
  console.log(WRITE ? `Done: ${total} documents updated.` : `Dry run: ${total} documents would change. Set EDITORIAL_WRITE=1 to apply.`)
  process.exit(0)
}

// Top-level await: payload run exits as soon as the module has loaded.
await run()
