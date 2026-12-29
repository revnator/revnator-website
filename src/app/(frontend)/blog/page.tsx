import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/v2/seo'

import { BlogIndex } from '@/components/site/blog/BlogIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getBlogCategories, getPostList } from '@/lib/v2/blog'
import { getBlogText } from '@/lib/v2/blogDocsText'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

// Static + ISR. Publishing a post clears the "blog-posts" tag; the hourly
// window is a safety net.
export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getBlogText()
  return pageMetadata({ title: seo.title, description: seo.description, path: '/blog' })
}

export default async function BlogPage() {
  try {
    const [posts, categories, { text }] = await Promise.all([getPostList(), getBlogCategories(), getBlogText()])
    return (
      <>
        <BlogIndex posts={posts} categories={categories} text={text} />
      </>
    )
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render the blog listing:', error)
    return <Unavailable />
  }
}
