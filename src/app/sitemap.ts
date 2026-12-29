import type { MetadataRoute } from 'next'
import config from '@payload-config'
import { getPayload, type CollectionSlug, type Where } from 'payload'

import { pagePath } from '@/lib/v2/pagePath'
import { getServerSideURL } from '@/utilities/getURL'

// Built from Payload at build time and refreshed hourly, so new pages appear
// without a deploy. Replaces next-sitemap, which read the previous deploy's API.
export const revalidate = 3600

type Row = { slug?: string | null; updatedAt?: string; [k: string]: unknown }

const PUBLISHED: Where = { isPublished: { equals: true } }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getServerSideURL().replace(/\/$/, '')
  const entries: MetadataRoute.Sitemap = []
  const add = (path: string, lastModified?: string, priority = 0.6) =>
    entries.push({ url: `${base}${path}`, lastModified: lastModified ? new Date(lastModified) : undefined, priority })

  // Listing pages served by their own routes.
  for (const path of ['/blog', '/docs', '/resources', '/legal', '/news']) add(path, undefined, 0.7)

  try {
    const payload = await getPayload({ config })
    const list = async (collection: CollectionSlug, where?: Where, select?: Record<string, true>) =>
      (await payload.find({ collection, where, limit: 1000, depth: 0, pagination: false, select: { slug: true, updatedAt: true, ...select } }))
        .docs as unknown as Row[]

    for (const p of await list('pages', { and: [{ _status: { equals: 'published' } }, { 'meta.noIndex': { not_equals: true } }] })) {
      add(pagePath(p.slug), p.updatedAt, p.slug === 'home' ? 1 : 0.8)
    }
    const capabilities = await list('capabilities', PUBLISHED)
    for (const c of capabilities) add(`/platform/${c.slug}`, c.updatedAt, 0.8)
    for (const m of await list('modules', PUBLISHED)) add(`/platform/${m.slug}`, m.updatedAt, 0.8)
    for (const s of await list('solutions', PUBLISHED)) add(`/solutions/${s.slug}`, s.updatedAt, 0.7)
    for (const u of await list('use-cases', PUBLISHED)) add(`/use-cases/${u.slug}`, u.updatedAt, 0.7)

    const resources = await list('resources', PUBLISHED, { type: true })
    for (const type of new Set(resources.map((r) => String(r.type)))) add(`/resources/${type}`, undefined, 0.6)
    for (const r of resources) add(`/resources/${r.type}/${r.slug}`, r.updatedAt, 0.5)

    const now = new Date().toISOString()
    const posts = await list('blog-posts', {
      and: [{ status: { equals: 'published' } }, { publishedDate: { less_than_equal: now } }],
    })
    for (const p of posts) add(`/blog/${p.slug}`, p.updatedAt, 0.6)
    for (const c of await list('blog-categories')) add(`/blog/category/${c.slug}`, c.updatedAt, 0.4)

    const sections = new Map((await list('doc-sections', PUBLISHED)).map((s) => [s.id as number, s.slug]))
    for (const d of await list('doc-pages', PUBLISHED, { section: true })) {
      const section = sections.get(d.section as number)
      if (section) add(`/docs/${section}/${d.slug}`, d.updatedAt, 0.5)
    }
    for (const l of await list('legal-documents', PUBLISHED)) add(`/legal/${l.slug}`, l.updatedAt, 0.3)
    for (const n of await list('news-articles', { status: { equals: 'published' } })) add(`/news/${n.slug}`, n.updatedAt, 0.4)
  } catch (err) {
    // CI builds without a database; the listing pages above are still valid.
    console.error('sitemap: Payload unavailable, sitemap holds the listing pages only', err)
  }

  const seen = new Set<string>()
  return entries.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)))
}
