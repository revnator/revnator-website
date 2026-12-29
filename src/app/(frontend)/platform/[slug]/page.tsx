import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Module } from '@/payload-types'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { NOT_FOUND_METADATA, pageMetadata, preferDescription } from '@/lib/v2/seo'

import { rethrowRenderError } from '@/utilities/rethrowRenderError'
import { CapabilityPage } from '@/components/site/pages/CapabilityPage'
import { ModulePage } from '@/components/site/pages/ModulePage'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getCapabilities, getCapabilityBySlug, getModulesForCapability } from '@/lib/v2/data'
import { getDocGuides } from '@/lib/v2/pages'

// /platform/<slug> serves both levels of the platform. Capability slugs
// (data, operations, ...) and module slugs (contacts, pipeline, ...) never
// overlap, so a capability is tried first and a module second.

const getModuleBySlug = (slug: string) =>
  unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      const result = await payload.find({
        collection: 'modules',
        where: {
          slug: { equals: slug },
          isPublished: { equals: true },
        },
        limit: 1,
        depth: 1,
      })
      return (result.docs[0] as Module | undefined) ?? null
    },
    [`module-${slug}`],
    { tags: [`module-${slug}`, 'modules', 'capabilitys'] },
  )

// Static + ISR. Payload afterChange hooks call revalidateTag() for instant updates;
// the hourly window is a safety net for data that is not tag-tracked.
export const revalidate = 3600

// Returning [] enables ISR for this dynamic route: each page renders on its first
// request, is cached, and is then served from cache until revalidated.
export async function generateStaticParams() {
  return []
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  try {
    const { slug } = await params
    const capability = await getCapabilityBySlug(slug)
    if (capability) {
      const og = getOgImageUrl(capability.meta?.image)
      return pageMetadata({
        title: capability.meta?.title || capability.name,
        description: preferDescription(capability.meta?.description, capability.lead),
        path: `/platform/${capability.slug}`,
        image: og,
      })
    }
    const m = await getModuleBySlug(slug)()
    if (!m) return NOT_FOUND_METADATA

    const title = m.meta?.title || m.shortName || m.name
    const description = preferDescription(m.meta?.description, m.lead || m.heroDescription)
    const og = getOgImageUrl(m.meta?.image)
    return pageMetadata({ title, description, path: `/platform/${m.slug}`, image: og })
  } catch {
    return {}
  }
}

export default async function PlatformSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<React.ReactElement> {
  const { slug } = await params
  try {
    const capability = await getCapabilityBySlug(slug)
    if (capability) {
      const [modules, all] = await Promise.all([
        getModulesForCapability(capability.id),
        getCapabilities(),
      ])
      return (
        <CapabilityPage
          capability={capability}
          modules={modules}
          others={all.filter((c) => c.slug !== capability.slug)}
        />
      )
    }

    const m = await getModuleBySlug(slug)()
    if (!m) notFound()

    const capId = typeof m.capability === 'object' && m.capability ? m.capability.id : m.capability
    const docIds = (m.docSections ?? []).map((d) => (typeof d === 'object' ? d.id : d))
    const [siblings, all, guides] = await Promise.all([
      capId ? getModulesForCapability(capId) : Promise.resolve([] as Module[]),
      getCapabilities(),
      getDocGuides(docIds),
    ])

    return (
      <ModulePage
        module={m}
        siblings={siblings.filter((o) => o.slug !== m.slug)}
        otherCapabilities={all.filter((c) => c.id !== capId)}
        guides={guides}
      />
    )
  } catch (error) {
    rethrowRenderError(error)
    console.error(`Failed to render /platform/${slug}:`, error)
    return <Unavailable />
  }
}
