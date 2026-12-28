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
 *
 * Articles that announce v1 features as launched, with figures nobody can
 * verify, are set to draft rather than rewritten (hide, don't delete).
 *
 * It matches on text, so it can be run more than once. Personal branch only.
 */
import config from '@payload-config'
import { getPayload, type CollectionSlug } from 'payload'

import { fixBody, fixTitle, type TextOptions } from './editorial-text'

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
    next.text = heading ? fixTitle(node.text, o) : fixBody(node.text, o)
    if (VERBOSE && next.text !== node.text) {
      samples.push(`    ${heading ? 'h' : 'p'}: "${node.text.slice(0, 90)}" → "${String(next.text).slice(0, 90)}"`)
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

function fixDoc(doc: Record<string, unknown>): Record<string, unknown> {
  const o: TextOptions = { category: CATEGORY_POSTS.has(String(doc.slug)) }
  const data: Record<string, unknown> = {}
  for (const k of TITLE_FIELDS) if (typeof doc[k] === 'string') data[k] = fixTitle(doc[k] as string, o)
  for (const k of BODY_FIELDS) if (typeof doc[k] === 'string') data[k] = fixBody(doc[k] as string, o)
  for (const k of RICH_FIELDS) if (doc[k] && typeof doc[k] === 'object') data[k] = fixRich(doc[k] as Node, o)
  const meta = doc.meta as Record<string, unknown> | undefined
  if (meta && typeof meta === 'object') {
    data.meta = {
      ...meta,
      ...(typeof meta.title === 'string' ? { title: fixTitle(meta.title, o) } : {}),
      ...(typeof meta.description === 'string' ? { description: fixBody(meta.description, o) } : {}),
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
      const data = fixDoc(doc)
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
  console.log(WRITE ? `Done: ${total} documents updated.` : `Dry run: ${total} documents would change. Set EDITORIAL_WRITE=1 to apply.`)
  process.exit(0)
}

// Top-level await: payload run exits as soon as the module has loaded.
await run()
