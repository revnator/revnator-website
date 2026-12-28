import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PostCard, PostMeta, categoryName } from '@/components/site/blog/PostCard'
import { Cta } from '@/components/site/Cta'
import { Icon } from '@/components/site/Icon'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { Prose, tocOf } from '@/components/site/Prose'
import { getShellActions } from '@/lib/v2/shell'
import { getImageUrl } from '@/lib/getImageUrl'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import { getBlogPost, getPostList, relatedPosts } from '@/lib/v2/blog'
import { getBlogText } from '@/lib/v2/blogDocsText'
import type { BlogPost } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

export const revalidate = 3600

// Posts render on first request and are then cached (ISR).
export async function generateStaticParams() {
  return []
}

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const { slug } = await params
    const p = await getBlogPost(slug)
    if (!p) return NOT_FOUND_METADATA
    const title = p.meta?.title || p.title
    const description = p.meta?.description || p.excerpt
    const og = getOgImageUrl(p.meta?.image) || getOgImageUrl(p.featuredImage)
    return pageMetadata({
      title,
      description,
      path: `/blog/${p.slug}`,
      image: og,
      type: 'article',
      publishedTime: p.publishedDate,
    })
  } catch {
    return {}
  }
}

const initials = (p: BlogPost) =>
  p.authorInitials ||
  p.authorName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params
  let post: BlogPost | null
  let all: Awaited<ReturnType<typeof getPostList>>
  try {
    ;[post, all] = await Promise.all([getBlogPost(slug), getPostList()])
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render a blog post:', error)
    return <Unavailable />
  }
  if (!post) notFound()

  const toc = tocOf(post.body)
  const more = relatedPosts(post, all)
  // The in-post box uses the header's quieter button (the demo), or the main
  // one when the second button is switched off.
  const [actions, { text: t }] = await Promise.all([getShellActions(), getBlogText()])
  const boxAction = actions.secondary ?? actions.primary
  const cat = typeof post.category === 'object' ? post.category : null
  const site = getServerSideURL()
  const image = getImageUrl(post.featuredImage, 'blogFeatured')
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedDate,
    dateModified: post.updatedAt,
    author: { '@type': 'Person', name: post.authorName },
    publisher: { '@type': 'Organization', name: 'Revnator' },
    mainEntityOfPage: `${site}/blog/${post.slug}`,
    ...(image ? { image } : {}),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }}
      />
      <article className="ws-article">
        <header className="ws-article__head">
          <div className="ws-wrap">
            <nav className="ws-crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/blog">{t.crumbLabel}</Link>
                </li>
                {cat && (
                  <li>
                    <Link href={`/blog/category/${cat.slug}`}>{categoryName(post)}</Link>
                  </li>
                )}
              </ol>
            </nav>
            <h1 className="ws-h1">{post.title}</h1>
            <p className="ws-lead">{post.excerpt}</p>
            <p className="ws-article__meta">
              <span className="rv-avatar rv-avatar--s" aria-hidden="true">
                {initials(post)}
              </span>
              <span>{post.authorName}</span>
              <span aria-hidden="true">·</span>
              <PostMeta p={post} />
            </p>
          </div>
        </header>
        <div className="ws-wrap ws-article__body">
          {toc.length > 2 && (
            <aside className="ws-toc" aria-labelledby="toc-title">
              <p id="toc-title" className="ws-eyebrow">
                {t.tocLabel}
              </p>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.text}</a>
                  </li>
                ))}
              </ol>
            </aside>
          )}
          <div>
            <Prose data={post.body} />
            {(post.tags ?? []).length > 0 && (
              <ul className="ws-tags" aria-label="Tags">
                {(post.tags ?? []).map((t) => (
                  <li key={t.id ?? t.text} className="rv-tag">
                    {t.text}
                  </li>
                ))}
              </ul>
            )}
            <aside className="ws-article__cta ws-field ws-field--section" aria-label={t.boxTitle}>
              <p className="ws-h3">{t.boxTitle}</p>
              <p className="ws-body">{t.boxText}</p>
              <div className="ws-actions">
                <Cta href={boxAction.href} kind="light" size="m">
                  {boxAction.label}
                </Cta>
                <Cta href={t.boxLinkHref} kind="outline-light" size="m">
                  {t.boxLinkLabel}
                </Cta>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="ws-section ws-section--sunken" aria-labelledby="related-title">
          <div className="ws-wrap">
            <div className="ws-head ws-head--split">
              <h2 id="related-title" className="ws-h2">
                {t.relatedTitle}
              </h2>
              <Link className="ws-more" href="/blog">
                {t.allArticlesLabel} <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <div className="ws-posts">
              {more.map((o) => (
                <PostCard key={o.slug} p={o} level={3} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
