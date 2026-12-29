import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { Resource, ResourcesPage } from '@/payload-types'
import { resourceTypeOptions, type ResourceType } from '@/collections/Resources'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

import { pageText, type PageText } from './pageText'
import { HUB_DEFAULTS, TYPE_FIELD, resolveTypeText, type ResourceTypeInfo } from './resourceTypes'

export type { ResourceTypeInfo } from './resourceTypes'
export type ResourceTypes = Record<ResourceType, ResourceTypeInfo>

export type ResourcesText = {
  types: ResourceTypes
  text: PageText<'resources'>
  hub: { heading: string; subheading: string }
  /** The global as stored, for the hub's SEO fields and image. */
  page: ResourcesPage | null
}

/**
 * The resource type names and the resources labels from Resources →
 * Resources page. Every empty field, and a missing database (CI builds),
 * gives the default wording. Depth 1 everywhere: the cache key is the slug.
 */
export async function getResourcesText(): Promise<ResourcesText> {
  let page: ResourcesPage | null = null
  try {
    page = await getCachedGlobal('resources-page', 1)()
  } catch (error) {
    rethrowRenderError(error)
  }
  const saved = (page?.types ?? {}) as Record<string, unknown>
  const types = Object.fromEntries(
    RESOURCE_TYPE_ORDER.map((t) => [t, resolveTypeText(t, saved[TYPE_FIELD[t]])]),
  ) as ResourceTypes
  return {
    types,
    text: pageText('resources', page?.text, {}),
    hub: {
      heading: page?.heading?.trim() || HUB_DEFAULTS.heading,
      subheading: page?.subheading?.trim() || HUB_DEFAULTS.subheading,
    },
    page,
  }
}

export const getResourceTypes = async (): Promise<ResourceTypes> => (await getResourcesText()).types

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
