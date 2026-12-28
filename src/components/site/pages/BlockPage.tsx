import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderV2Blocks } from '@/blocks/v2/RenderV2Blocks'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import { DEFAULT_TITLE } from '@/lib/v2/brand'
import { getPage } from '@/lib/v2/pages'
import { pagePath } from '@/lib/v2/pagePath'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

/** Metadata for a page from the Pages collection, from its SEO tab. */
export async function blockPageMetadata(slug: string): Promise<Metadata> {
  try {
    const page = await getPage(slug)
    if (!page) return NOT_FOUND_METADATA
    const og = getOgImageUrl(page.meta?.image)
    // The home page sets the full title itself, without the "| Revnator" suffix.
    const home = slug === 'home'
    return pageMetadata({
      title: home ? (page.meta?.title && page.meta.title !== 'Home' ? page.meta.title : DEFAULT_TITLE) : page.meta?.title || page.title,
      absoluteTitle: home,
      description: page.meta?.description,
      path: pagePath(slug),
      image: og,
    })
  } catch {
    return {}
  }
}

/** Renders a page from the Pages collection, or a 404 if it isn't published. */
export async function BlockPage({ slug }: { slug: string }) {
  let page: Awaited<ReturnType<typeof getPage>>
  try {
    page = await getPage(slug)
  } catch (error) {
    rethrowRenderError(error)
    console.error(`Failed to load page "${slug}":`, error)
    return <Unavailable />
  }
  if (!page) notFound()
  return (
    <>
      <RenderV2Blocks blocks={page.layout} />
    </>
  )
}

/** Shown only in development, or in CI builds that run without a database. */
export function Unavailable() {
  return (
    <section className="ws-section">
      <div className="ws-wrap">
        <p className="ws-lead">This page is temporarily unavailable.</p>
      </div>
    </section>
  )
}
