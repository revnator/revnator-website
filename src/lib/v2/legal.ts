import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { IconName } from '@/design-system/icons'
import type { LegalDocument } from '@/payload-types'

export type LegalListItem = Pick<LegalDocument, 'id' | 'slug' | 'title' | 'description' | 'lastUpdated' | 'icon'>

/** Published legal documents, in their set order. */
export const getLegalDocs = unstable_cache(
  async (): Promise<LegalListItem[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'legal-documents',
      where: { isPublished: { equals: true } },
      sort: ['order', 'title'],
      limit: 100,
      depth: 0,
      select: { slug: true, title: true, description: true, lastUpdated: true, icon: true },
    })
    return docs as LegalListItem[]
  },
  ['v2-legal-docs'],
  { tags: ['legal-docs'] },
)

export const getLegalDoc = (slug: string) =>
  unstable_cache(
    async (): Promise<LegalDocument | null> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'legal-documents',
        where: { and: [{ slug: { equals: slug } }, { isPublished: { equals: true } }] },
        limit: 1,
        depth: 1,
      })
      return docs[0] ?? null
    },
    [`v2-legal-doc-${slug}`],
    { tags: [`legal-${slug}`, 'legal-docs'] },
  )()

const ICON: Record<string, IconName> = { ShieldCheck: 'shield-check', Shield: 'shield-check', Lock: 'lock' }
export const legalIcon = (d: Pick<LegalDocument, 'icon'>): IconName => (d.icon && ICON[d.icon]) || 'file-text'
