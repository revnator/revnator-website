import type { Metadata } from 'next'

import { ResourceIndex } from '@/components/site/resources/ResourceIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { pageMetadata } from '@/lib/v2/seo'
import { getLatestBlogPosts, getResources } from '@/lib/v2/pages'
import { getResourcesText } from '@/lib/v2/resources'
import { HUB_DEFAULTS } from '@/lib/v2/resourceTypes'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

// Static + ISR. The Resources collection and the Resources page global
// revalidate their tags on publish.
export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const { page, hub } = await getResourcesText()
  return pageMetadata({
    title: page?.meta?.title || HUB_DEFAULTS.seoTitle,
    description: page?.meta?.description || hub.subheading,
    path: '/resources',
    image: getOgImageUrl(page?.meta?.image),
  })
}

export default async function Page() {
  try {
    const [resources, posts, { types, text, hub }] = await Promise.all([
      getResources(),
      getLatestBlogPosts(),
      getResourcesText(),
    ])
    return (
      <ResourceIndex
        resources={resources}
        posts={posts}
        types={types}
        text={text}
        heading={hub.heading}
        lead={hub.subheading}
      />
    )
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render resources hub:', error)
    return <Unavailable />
  }
}
