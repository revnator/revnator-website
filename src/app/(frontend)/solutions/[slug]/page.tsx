import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SolutionPage } from '@/components/site/pages/SolutionPage'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import { getSolutionBySlug, getSolutions } from '@/lib/v2/data'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

type Params = { params: Promise<{ slug: string }> }

// Static + ISR, like the other content routes. The Solutions collection hooks
// revalidate `solution-<slug>` and `solutions` on publish.
export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const t = await getSolutionBySlug((await params).slug)
    if (!t) return NOT_FOUND_METADATA
    const og = getOgImageUrl(t.meta?.image)
    return pageMetadata({
      title: t.meta?.title || `Revnator for ${t.name.toLowerCase()}`,
      description: t.meta?.description || t.lead,
      path: `/solutions/${t.slug}`,
      image: og,
    })
  } catch {
    return {}
  }
}

export default async function TeamPage({ params }: Params) {
  const { slug } = await params
  let solution: Awaited<ReturnType<typeof getSolutionBySlug>>
  let all: Awaited<ReturnType<typeof getSolutions>>
  try {
    ;[solution, all] = await Promise.all([getSolutionBySlug(slug), getSolutions()])
  } catch (error) {
    rethrowRenderError(error)
    console.error(`Failed to load solution "${slug}":`, error)
    return <Unavailable />
  }
  if (!solution) notFound()
  return <SolutionPage solution={solution} others={all.filter((o) => o.slug !== solution.slug)} />
}
