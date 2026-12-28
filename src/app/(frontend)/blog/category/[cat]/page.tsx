import type { Metadata } from 'next'

import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import { notFound } from 'next/navigation'

import { BlogIndex } from '@/components/site/blog/BlogIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getBlogCategories, getPostList } from '@/lib/v2/blog'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

type Params = { params: Promise<{ cat: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const { cat } = await params
    const c = (await getBlogCategories()).find((x) => x.slug === cat)
    return c
      ? pageMetadata({
          title: `${c.name} articles`,
          description: `Practical ${c.name.toLowerCase()} articles from the Revnator blog, for lean teams that run their revenue in one system, from first touch to renewal.`,
          path: `/blog/category/${c.slug}`,
        })
      : NOT_FOUND_METADATA
  } catch {
    return {}
  }
}

export default async function BlogCategoryPage({ params }: Params) {
  const { cat } = await params
  let data: [Awaited<ReturnType<typeof getPostList>>, Awaited<ReturnType<typeof getBlogCategories>>]
  try {
    data = await Promise.all([getPostList(), getBlogCategories()])
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render a blog category:', error)
    return <Unavailable />
  }
  const [posts, categories] = data
  const category = categories.find((c) => c.slug === cat)
  if (!category) notFound()
  return (
    <>
      <BlogIndex posts={posts} categories={categories} category={category} />
    </>
  )
}
