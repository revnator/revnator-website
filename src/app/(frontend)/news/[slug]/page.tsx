import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import { formatDate } from '@/components/site/blog/PostCard'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { Prose } from '@/components/site/Prose'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import type { NewsArticle } from '@/payload-types'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

const getArticle = (slug: string) =>
  unstable_cache(
    async (): Promise<NewsArticle | null> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'news-articles',
        where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
        limit: 1,
        depth: 1,
      })
      return docs[0] ?? null
    },
    [`v2-news-${slug}`],
    { tags: [`news-${slug}`, 'news-articles'] },
  )()

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const a = await getArticle((await params).slug)
    if (!a) return NOT_FOUND_METADATA
    const og = getOgImageUrl(a.meta?.image) || getOgImageUrl(a.featuredImage)
    return pageMetadata({
      title: a.meta?.title || a.title,
      description: a.meta?.description || a.excerpt,
      path: `/news/${a.slug}`,
      image: og,
      type: 'article',
      publishedTime: a.publishedDate,
    })
  } catch {
    return {}
  }
}

export default async function NewsArticlePage({ params }: Params) {
  const { slug } = await params
  let a: NewsArticle | null
  try {
    a = await getArticle(slug)
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render a news article:', error)
    return <Unavailable />
  }
  if (!a) notFound()

  return (
    <>
      <article className="ws-article">
        <header className="ws-article__head">
          <div className="ws-wrap">
            <nav className="ws-crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/news">Newsroom</Link>
                </li>
                <li>{a.category}</li>
              </ol>
            </nav>
            <h1 className="ws-h1">{a.title}</h1>
            <p className="ws-lead">{a.excerpt}</p>
            <p className="ws-article__meta">
              {a.authorName && (
                <>
                  <span>{a.authorName}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <time dateTime={a.publishedDate}>{formatDate(a.publishedDate)}</time>
            </p>
          </div>
        </header>
        <div className="ws-wrap ws-article__body">
          <div>
            <Prose data={a.body} />
          </div>
        </div>
      </article>
    </>
  )
}
