import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/v2/seo'
import { notFound } from 'next/navigation'

import { BlogIndex, pageCount } from '@/components/site/blog/BlogIndex'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getBlogCategories, getPostList } from '@/lib/v2/blog'
import { getBlogText } from '@/lib/v2/blogDocsText'
import { fill } from '@/lib/v2/siteText'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

export const revalidate = 3600

// Pages render on first request and are then cached (ISR).
export async function generateStaticParams() {
  return []
}

type Params = { params: Promise<{ n: string }> }

/** Page 1 lives at /blog, so only 2 and up are valid here. */
const pageNumber = (raw: string) => (/^[1-9]\d*$/.test(raw) ? Number(raw) : NaN)

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { n } = await params
  const { seo } = await getBlogText()
  return pageMetadata({ title: fill(seo.pageTitle, { n }), path: `/blog/page/${n}` })
}

export default async function BlogListPage({ params }: Params) {
  const n = pageNumber((await params).n)
  if (!(n >= 2)) notFound()
  let data: [
    Awaited<ReturnType<typeof getPostList>>,
    Awaited<ReturnType<typeof getBlogCategories>>,
    Awaited<ReturnType<typeof getBlogText>>,
  ]
  try {
    data = await Promise.all([getPostList(), getBlogCategories(), getBlogText()])
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render a blog listing page:', error)
    return <Unavailable />
  }
  const [posts, categories, { text }] = data
  if (n > pageCount(posts.length)) notFound()
  return (
    <>
      <BlogIndex posts={posts} categories={categories} page={n} text={text} />
    </>
  )
}
