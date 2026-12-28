import type { Metadata } from 'next'

import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import { notFound } from 'next/navigation'

import { BlogIndex } from '@/components/site/blog/BlogIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getBlogCategories, getPostList } from '@/lib/v2/blog'
import { getBlogText } from '@/lib/v2/blogDocsText'
import { fill } from '@/lib/v2/siteText'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

type Params = { params: Promise<{ cat: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const { cat } = await params
    const [categories, { seo }] = await Promise.all([getBlogCategories(), getBlogText()])
    const c = categories.find((x) => x.slug === cat)
    if (!c) return NOT_FOUND_METADATA
    const values = { name: c.name, category: c.name.toLowerCase() }
    return pageMetadata({
      title: c.meta?.title?.trim() || fill(seo.categoryTitle, values),
      description: c.meta?.description?.trim() || c.description?.trim() || fill(seo.categoryDescription, values),
      path: `/blog/category/${c.slug}`,
    })
  } catch {
    return {}
  }
}

export default async function BlogCategoryPage({ params }: Params) {
  const { cat } = await params
  let data: [
    Awaited<ReturnType<typeof getPostList>>,
    Awaited<ReturnType<typeof getBlogCategories>>,
    Awaited<ReturnType<typeof getBlogText>>,
  ]
  try {
    data = await Promise.all([getPostList(), getBlogCategories(), getBlogText()])
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render a blog category:', error)
    return <Unavailable />
  }
  const [posts, categories, { text }] = data
  const category = categories.find((c) => c.slug === cat)
  if (!category) notFound()
  return (
    <>
      <BlogIndex posts={posts} categories={categories} category={category} text={text} />
    </>
  )
}
