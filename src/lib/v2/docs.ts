import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { IconName } from '@/design-system/icons'
import type { DocPage, DocSection } from '@/payload-types'

const published = { isPublished: { equals: true } }

export type DocLink = { id: number; slug: string; title: string; href: string; section: DocSection }
export type DocTreeSection = DocSection & { pages: (DocLink & Pick<DocPage, 'startHere' | 'summary'>)[] }

const idOf = (v: number | { id: number } | null | undefined) => (typeof v === 'object' && v ? v.id : v)

/** Published sections, each with its published pages, both in set order. Empty sections are dropped. */
export const getDocsTree = unstable_cache(
  async (): Promise<DocTreeSection[]> => {
    const payload = await getPayload({ config })
    const [{ docs: sections }, { docs: pages }] = await Promise.all([
      payload.find({ collection: 'doc-sections', where: published, sort: 'order', limit: 200, depth: 0 }),
      payload.find({
        collection: 'doc-pages',
        where: published,
        sort: 'order',
        limit: 2000,
        depth: 0,
        select: { slug: true, title: true, section: true, startHere: true, summary: true },
      }),
    ])
    return sections
      .map((s) => ({
        ...s,
        pages: pages
          .filter((p) => idOf(p.section) === s.id)
          .map((p) => ({
            id: p.id,
            slug: p.slug,
            title: p.title,
            href: `/docs/${s.slug}/${p.slug}`,
            section: s,
            startHere: p.startHere,
            summary: p.summary,
          })),
      }))
      .filter((s) => s.pages.length > 0)
  },
  ['v2-docs-tree'],
  { tags: ['doc-sections', 'doc-pages'] },
)

export const getDocPage = (sectionSlug: string, pageSlug: string) =>
  unstable_cache(
    async (): Promise<DocPage | null> => {
      const payload = await getPayload({ config })
      const { docs: sections } = await payload.find({
        collection: 'doc-sections',
        where: { and: [published, { slug: { equals: sectionSlug } }] },
        limit: 1,
        depth: 0,
      })
      if (!sections[0]) return null
      const { docs } = await payload.find({
        collection: 'doc-pages',
        where: { and: [published, { slug: { equals: pageSlug } }, { section: { equals: sections[0].id } }] },
        limit: 1,
        depth: 1,
      })
      return docs[0] ?? null
    },
    [`v2-doc-page-${sectionSlug}-${pageSlug}`],
    { tags: [`doc-${pageSlug}`, 'doc-pages', 'doc-sections'] },
  )()

/**
 * Previous and next pages. An editor's choice on the Navigation tab wins;
 * otherwise the neighbours in reading order (section order, then page order).
 */
export function neighbours(page: DocPage, tree: DocTreeSection[]) {
  const flat = tree.flatMap((s) => s.pages)
  const byId = new Map(flat.map((p) => [p.id, p]))
  const i = flat.findIndex((p) => p.id === page.id)
  const pick = (chosen: DocPage['previousPage'], fallback: DocLink | undefined) =>
    chosen ? byId.get(idOf(chosen) as number) : fallback
  return {
    prev: pick(page.previousPage, i > 0 ? flat[i - 1] : undefined),
    next: pick(page.nextPage, i >= 0 ? flat[i + 1] : undefined),
  }
}


// v1 sections stored Lucide names; until an editor sets the new icon, use the
// nearest design-system icon.
const FROM_LUCIDE: Record<string, IconName> = {
  Rocket: 'accelerate',
  LayoutDashboard: 'workspace',
  Users: 'contacts',
  Building2: 'accounts',
  Mail: 'sequences',
  GitBranch: 'pipeline',
  Calendar: 'calendar-check',
  MessageCircle: 'social',
  Sparkles: 'ai',
  FileText: 'file-text',
  BarChart3: 'reports',
  Plug: 'plug',
  Code: 'api',
  Shield: 'shield-check',
  BookOpen: 'book-open',
}

export const sectionIcon = (s: Pick<DocSection, 'glyph' | 'icon'>): IconName =>
  (s.glyph as IconName | null | undefined) ?? (s.icon ? FROM_LUCIDE[s.icon] : undefined) ?? 'book-open'
