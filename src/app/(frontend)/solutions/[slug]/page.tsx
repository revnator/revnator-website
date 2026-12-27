import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SolutionPage } from '@/components/site/pages/SolutionPage'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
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
    if (!t) return {}
    const og = getOgImageUrl(t.meta?.image)
    return {
      title: t.meta?.title || `Revnator for ${t.name.toLowerCase()}`,
      description: t.meta?.description || t.lead,
      openGraph: { images: og ? [{ url: og }] : undefined },
    }
  } catch {
    return {}
  }
}

export default async function TeamPage({ params }: Params) {
  const { slug } = await params
  try {
    const solution = await getSolutionBySlug(slug)
    if (!solution) notFound()
    const all = await getSolutions()
    return <SolutionPage solution={solution} others={all.filter((o) => o.slug !== solution.slug)} />
  } catch (error) {
    rethrowRenderError(error)
    throw error
  }
}
