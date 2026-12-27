import { notFound } from 'next/navigation'

import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'
import { getPageSlugs } from '@/lib/v2/pages'
import { RESERVED_PAGE_SLUGS } from '@/lib/v2/pagePath'

type Params = { params: Promise<{ slug: string }> }

// Any other page from the Pages collection, such as /solutions or a page an
// editor adds later. Routes with their own folder (/pricing, /about, ...) take
// precedence over this one. Static + ISR.
export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const slugs = await getPageSlugs()
    return slugs.filter((slug) => !RESERVED_PAGE_SLUGS.has(slug)).map((slug) => ({ slug }))
  } catch {
    // No database (CI build): pages render on first request instead.
    return []
  }
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params
  if (RESERVED_PAGE_SLUGS.has(slug)) return {}
  return blockPageMetadata(slug)
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  // home and for-agencies are served at / and /for/agencies only.
  if (RESERVED_PAGE_SLUGS.has(slug)) notFound()
  return <BlockPage slug={slug} />
}
