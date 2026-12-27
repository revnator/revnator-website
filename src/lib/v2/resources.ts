import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { IconName } from '@/design-system/icons'
import type { Resource } from '@/payload-types'
import { resourceTypeOptions, type ResourceType } from '@/collections/Resources'

// Display settings for each resource type. The type value is the URL segment,
// so it is fixed in the collection config; these are the words around it.
export const RESOURCE_TYPES: Record<
  ResourceType,
  {
    label: string
    singular: string
    icon: IconName
    lead: string
    action: string
    formTitle: string
    submit: string
    /** formType accepted by /api/submit-form. */
    formType?: 'ebook' | 'whitepaper' | 'template' | 'webinar'
  }
> = {
  ebooks: {
    label: 'Ebooks',
    singular: 'Ebook',
    icon: 'book-open',
    lead: 'Long-form guides to one part of the revenue process, from first email to forecast.',
    action: 'Download free',
    formTitle: 'Get your free copy',
    submit: 'Get the ebook',
    formType: 'ebook',
  },
  whitepapers: {
    label: 'Reports',
    singular: 'Report',
    icon: 'chart-columns',
    lead: 'Research on how revenue teams buy, use and get value from their tools.',
    action: 'Download the report',
    formTitle: 'Download the full report',
    submit: 'Get the report',
    formType: 'whitepaper',
  },
  templates: {
    label: 'Templates',
    singular: 'Template',
    icon: 'forms',
    lead: 'Scripts and sequences to copy, adapt and use today.',
    action: 'Get the template',
    formTitle: 'Get this template free',
    submit: 'Get the template',
    formType: 'template',
  },
  webinars: {
    label: 'Webinars',
    singular: 'Webinar',
    icon: 'play',
    lead: 'Recorded sessions with the Revnator team.',
    action: 'Watch the recording',
    formTitle: 'Watch the recording',
    submit: 'Get the recording',
    formType: 'webinar',
  },
  'case-studies': {
    label: 'Customer stories',
    singular: 'Customer story',
    icon: 'trend-up',
    lead: 'How revenue teams run on Revnator, in their own words.',
    action: 'Read the story',
    formTitle: '',
    submit: '',
  },
}

export const RESOURCE_TYPE_ORDER: ResourceType[] = resourceTypeOptions.map((o) => o.value)

export function isResourceType(value: string): value is ResourceType {
  return (RESOURCE_TYPE_ORDER as string[]).includes(value)
}

export const resourceHref = (r: Pick<Resource, 'type' | 'slug'>) => `/resources/${r.type}/${r.slug}`

export const isGated = (r: Pick<Resource, 'type'>) => r.type !== 'case-studies'

const published = { isPublished: { equals: true } }

export const getResourceBySlug = (type: ResourceType, slug: string) =>
  unstable_cache(
    async (): Promise<Resource | null> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'resources',
        where: { and: [{ type: { equals: type } }, { slug: { equals: slug } }, published] },
        limit: 1,
        depth: 1,
      })
      return docs[0] ?? null
    },
    [`v2-resource-${type}-${slug}`],
    { tags: [`resource-${slug}`, 'resources'] },
  )()

/** Up to three other resources, same type first. */
export function moreLike(r: Resource, all: Resource[]): Resource[] {
  const others = all.filter((o) => o.id !== r.id)
  return [...others.filter((o) => o.type === r.type), ...others.filter((o) => o.type !== r.type)].slice(0, 3)
}
