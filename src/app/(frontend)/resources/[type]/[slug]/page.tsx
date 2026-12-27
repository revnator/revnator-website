import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import type { Resource } from '@/payload-types'
import { ResourcePage } from '@/components/site/pages/ResourcePage'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { getResources } from '@/lib/v2/pages'
import { getResourceBySlug, isResourceType, moreLike, resourceHref } from '@/lib/v2/resources'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

type Params = { params: Promise<{ type: string; slug: string }> }

// Static + ISR. The Resources collection hooks revalidate `resource-<slug>`
// and `resources` on publish.
export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const { type, slug } = await params
    if (!isResourceType(type)) return {}
    const r = await getResourceBySlug(type, slug)
    if (!r) return {}
    const title = r.meta?.title || r.title
    const description = r.meta?.description || r.summary
    const og = getOgImageUrl(r.meta?.image) || getOgImageUrl(r.cover)
    return {
      title,
      description,
      alternates: { canonical: resourceHref(r) },
      openGraph: { title, description, images: og ? [{ url: og }] : undefined },
    }
  } catch {
    return {}
  }
}

export default async function Page({ params }: Params) {
  const { type, slug } = await params
  if (!isResourceType(type)) notFound()
  let resource: Resource | null
  let all: Resource[]
  try {
    ;[resource, all] = await Promise.all([getResourceBySlug(type, slug), getResources()])
  } catch (error) {
    rethrowRenderError(error)
    console.error(`Failed to load resource "${type}/${slug}":`, error)
    return <Unavailable />
  }
  if (!resource) notFound()
  return <ResourcePage resource={resource} more={moreLike(resource, all)} />
}
