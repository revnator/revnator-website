import type { Metadata } from 'next'

import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import { notFound } from 'next/navigation'

import type { Resource } from '@/payload-types'
import { ResourceIndex } from '@/components/site/resources/ResourceIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getResources } from '@/lib/v2/pages'
import { RESOURCE_TYPES, isResourceType } from '@/lib/v2/resources'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

type Params = { params: Promise<{ type: string }> }

export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { type } = await params
  if (!isResourceType(type)) return NOT_FOUND_METADATA
  const t = RESOURCE_TYPES[type]
  return pageMetadata({ title: `${t.label} | Resources`, description: t.lead, path: `/resources/${type}` })
}

export default async function Page({ params }: Params) {
  const { type } = await params
  if (!isResourceType(type)) notFound()
  let resources: Resource[]
  try {
    resources = await getResources()
  } catch (error) {
    rethrowRenderError(error)
    console.error(`Failed to render resources/${type}:`, error)
    return <Unavailable />
  }
  // A type with nothing published has no page, so its tab is hidden too.
  if (!resources.some((r) => r.type === type)) notFound()
  return <ResourceIndex resources={resources} type={type} heading="" lead="" />
}
