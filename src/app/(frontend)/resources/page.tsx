import type { Metadata } from 'next'

import type { ResourcesPage as ResourcesPageGlobal } from '@/payload-types'
import { ResourceIndex } from '@/components/site/resources/ResourceIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { pageMetadata } from '@/lib/v2/seo'
import { getLatestBlogPosts, getResources } from '@/lib/v2/pages'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

// Static + ISR. The Resources collection and the Resources page global
// revalidate their tags on publish.
export const revalidate = 3600

const HEADING = 'Guides, reports and templates for revenue teams'
const LEAD = 'Free material from the Revnator team on outreach, pipeline, forecasting and AI.'

const getHubCopy = () => getCachedGlobal('resources-page', 1)() as Promise<ResourcesPageGlobal>

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await getHubCopy()
    const og = getOgImageUrl(page.meta?.image)
    return pageMetadata({
      title: page.meta?.title || 'Resources',
      description: page.meta?.description || LEAD,
      path: '/resources',
      image: og,
    })
  } catch {
    return pageMetadata({ title: 'Resources', description: LEAD, path: '/resources' })
  }
}

export default async function Page() {
  try {
    const [resources, posts, page] = await Promise.all([getResources(), getLatestBlogPosts(), getHubCopy()])
    return (
      <ResourceIndex
        resources={resources}
        posts={posts}
        heading={page.heading || HEADING}
        lead={page.subheading || LEAD}
      />
    )
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render resources hub:', error)
    return <Unavailable />
  }
}
