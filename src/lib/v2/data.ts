import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { Capability, Module, Solution } from '@/payload-types'

// Cached reads for the v2 platform pages. Tags match the collections'
// afterChange hooks (revalidateBySlug and revalidateModule), so publishing in
// Payload refreshes these pages straight away.

const published = { isPublished: { equals: true } }

export const getCapabilities = unstable_cache(
  async (): Promise<Capability[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'capabilities',
      where: published,
      sort: 'order',
      limit: 50,
      depth: 0,
      joins: false,
    })
    return docs
  },
  ['v2-capabilities'],
  { tags: ['capabilitys'] },
)

export const getCapabilityBySlug = (slug: string) =>
  unstable_cache(
    async (): Promise<Capability | null> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'capabilities',
        where: { and: [{ slug: { equals: slug } }, published] },
        limit: 1,
        depth: 1,
        joins: false,
      })
      return docs[0] ?? null
    },
    [`v2-capability-${slug}`],
    { tags: [`capability-${slug}`, 'solutions', 'modules'] },
  )()

export const getModulesForCapability = (capabilityId: number) =>
  unstable_cache(
    async (): Promise<Module[]> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'modules',
        where: { and: [{ capability: { equals: capabilityId } }, published] },
        sort: 'order',
        limit: 50,
        // depth 1 so each module's screenshot arrives as a media document.
        depth: 1,
      })
      return docs
    },
    [`v2-capability-modules-${capabilityId}`],
    { tags: ['modules'] },
  )()

export const getSolutions = unstable_cache(
  async (): Promise<Solution[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'solutions',
      where: published,
      sort: 'order',
      limit: 50,
      depth: 0,
    })
    return docs
  },
  ['v2-solutions'],
  { tags: ['solutions'] },
)

export const getSolutionBySlug = (slug: string) =>
  unstable_cache(
    async (): Promise<Solution | null> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'solutions',
        where: { and: [{ slug: { equals: slug } }, published] },
        limit: 1,
        depth: 1,
      })
      return docs[0] ?? null
    },
    [`v2-solution-${slug}`],
    { tags: [`solution-${slug}`, 'capabilitys'] },
  )()

/** Joins a list as "a, b and c". */
export function listText(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}
