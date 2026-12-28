import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/v2/seo'

import { BlogIndex } from '@/components/site/blog/BlogIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getBlogCategories, getPostList } from '@/lib/v2/blog'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

// Static + ISR. Publishing a post clears the "blog-posts" tag; the hourly
// window is a safety net.
export const revalidate = 3600

export const metadata: Metadata = pageMetadata({
  title: 'Blog',
  description: 'Practical guides on sales, outreach, pipeline and AI, for lean revenue teams.',
  path: '/blog',
})

export default async function BlogPage() {
  try {
    const [posts, categories] = await Promise.all([getPostList(), getBlogCategories()])
    return (
      <>
        <BlogIndex posts={posts} categories={categories} />
      </>
    )
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render the blog listing:', error)
    return <Unavailable />
  }
}
