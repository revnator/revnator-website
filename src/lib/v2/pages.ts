import { draftMode } from 'next/headers'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { BlogPost, DocSection, Module, NewsArticle, Page, Resource, UseCase } from '@/payload-types'

// Cached reads for pages built from blocks, and for the lists those blocks
// show. Tags match the collections' afterChange hooks, so publishing in
// Payload refreshes the pages straight away.

const published = { isPublished: { equals: true } }

/**
 * A page from the Pages collection. Published pages are cached under
 * `page-<slug>`. In draft mode (opened from the admin's Preview button) the
 * latest draft is read uncached.
 */
export async function getPage(slug: string): Promise<Page | null> {
  const { isEnabled: draft } = await draftMode()
  if (draft) {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      draft: true,
      limit: 1,
      depth: 1,
    })
    return docs[0] ?? null
  }
  return unstable_cache(
    async (): Promise<Page | null> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'pages',
        where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
        limit: 1,
        depth: 1,
      })
      return docs[0] ?? null
    },
    [`v2-page-${slug}`],
    { tags: [`page-${slug}`, 'pages'] },
  )()
}

/** Slugs of every published page, for generateStaticParams. */
export const getPageSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      limit: 200,
      depth: 0,
      select: { slug: true },
    })
    return docs.map((d) => d.slug).filter((s): s is string => Boolean(s))
  },
  ['v2-page-slugs'],
  { tags: ['pages'] },
)

export const getModules = unstable_cache(
  async (): Promise<Module[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'modules',
      where: published,
      sort: 'order',
      limit: 100,
      depth: 0,
    })
    return docs
  },
  ['v2-modules'],
  { tags: ['modules'] },
)

export const getUseCases = unstable_cache(
  async (): Promise<UseCase[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'use-cases',
      where: published,
      sort: 'order',
      limit: 100,
      depth: 0,
    })
    return docs
  },
  ['v2-use-cases'],
  { tags: ['use-cases'] },
)

export const getResources = unstable_cache(
  async (): Promise<Resource[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'resources',
      where: published,
      sort: '-createdAt',
      limit: 100,
      depth: 0,
    })
    return docs
  },
  ['v2-resources'],
  { tags: ['resources'] },
)

export const getLatestBlogPosts = unstable_cache(
  async (): Promise<BlogPost[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'blog-posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedDate',
      limit: 24,
      depth: 1,
      select: { title: true, slug: true, excerpt: true, publishedDate: true, category: true, readTime: true },
    })
    return docs as BlogPost[]
  },
  ['v2-latest-blog-posts'],
  { tags: ['blog-posts'] },
)

export const getLatestNews = unstable_cache(
  async (): Promise<NewsArticle[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'news-articles',
      where: { status: { equals: 'published' } },
      sort: '-publishedDate',
      limit: 24,
      depth: 0,
      select: { title: true, slug: true, excerpt: true, publishedDate: true, category: true },
    })
    return docs as NewsArticle[]
  },
  ['v2-latest-news'],
  { tags: ['news-articles'] },
)

export type DocTopic = { section: DocSection; href: string; count: number }

/** Published documentation sections with a link to their first page. */
export const getDocTopics = unstable_cache(
  async (): Promise<DocTopic[]> => {
    const payload = await getPayload({ config })
    const [{ docs: sections }, { docs: pages }] = await Promise.all([
      payload.find({ collection: 'doc-sections', where: published, sort: 'order', limit: 100, depth: 0 }),
      payload.find({
        collection: 'doc-pages',
        where: published,
        sort: 'order',
        limit: 1000,
        depth: 0,
        select: { slug: true, section: true },
      }),
    ])
    return sections.flatMap((section) => {
      const own = pages.filter((p) => (typeof p.section === 'object' ? p.section?.id : p.section) === section.id)
      if (own.length === 0) return []
      return [{ section, href: `/docs/${section.slug}/${own[0].slug}`, count: own.length }]
    })
  },
  ['v2-doc-topics'],
  { tags: ['doc-sections', 'doc-pages'] },
)

export type DocGuide = { href: string; section: string; title: string }

/** Published doc pages in the given sections, in section then page order. */
export const getDocGuides = (sectionIds: number[]) =>
  unstable_cache(
    async (): Promise<DocGuide[]> => {
      if (!sectionIds.length) return []
      const payload = await getPayload({ config })
      const [{ docs: sections }, { docs: pages }] = await Promise.all([
        payload.find({
          collection: 'doc-sections',
          where: { and: [published, { id: { in: sectionIds } }] },
          sort: 'order',
          limit: 100,
          depth: 0,
        }),
        payload.find({
          collection: 'doc-pages',
          where: { and: [published, { section: { in: sectionIds } }] },
          sort: 'order',
          limit: 200,
          depth: 0,
          select: { slug: true, title: true, section: true },
        }),
      ])
      return sections.flatMap((s) =>
        pages
          .filter((p) => (typeof p.section === 'object' ? p.section?.id : p.section) === s.id)
          .map((p) => ({ href: `/docs/${s.slug}/${p.slug}`, section: s.title, title: p.title })),
      )
    },
    [`v2-doc-guides-${[...sectionIds].sort((a, b) => a - b).join('-')}`],
    { tags: ['doc-sections', 'doc-pages'] },
  )()
