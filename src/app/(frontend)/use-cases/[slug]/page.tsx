import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { UseCase } from '@/payload-types'

import { UseCasePage } from '@/components/site/pages/UseCasePage'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

type Params = { params: Promise<{ slug: string }> }

const getUseCaseBySlug = (slug: string) =>
  unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      const result = await payload.find({
        collection: 'use-cases',
        where: { slug: { equals: slug }, isPublished: { equals: true } },
        limit: 1,
        depth: 1,
      })
      return (result.docs[0] as UseCase | undefined) ?? null
    },
    [`use-case-${slug}`],
    { tags: [`use-case-${slug}`, 'modules'] },
  )()

// Static + ISR. Payload afterChange hooks call revalidateTag() for instant updates;
// the hourly window is a safety net for data that is not tag-tracked.
export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const u = await getUseCaseBySlug((await params).slug)
    if (!u) return NOT_FOUND_METADATA
    const og = getOgImageUrl(u.meta?.image)
    return pageMetadata({
      title: u.meta?.title || `${u.shortName || u.name} with Revnator`,
      description: u.meta?.description || u.lead || u.heroDescription,
      path: `/use-cases/${u.slug}`,
      image: og,
    })
  } catch {
    return {}
  }
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  let useCase: UseCase | null
  try {
    useCase = await getUseCaseBySlug(slug)
  } catch (error) {
    rethrowRenderError(error)
    console.error(`Failed to load use case "${slug}":`, error)
    return <Unavailable />
  }
  if (!useCase) notFound()
  return <UseCasePage useCase={useCase} />
}
