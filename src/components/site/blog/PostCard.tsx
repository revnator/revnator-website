import Link from 'next/link'

import type { BlogPost } from '@/payload-types'

export type PostSummary = Pick<BlogPost, 'title' | 'slug' | 'excerpt' | 'publishedDate' | 'category' | 'readTime'>

export const categoryName = (p: Pick<BlogPost, 'category'>) =>
  typeof p.category === 'object' && p.category ? p.category.name : ''

/** "4 March 2026", in the site's British English. */
export function formatDate(iso?: string | null): string {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

export function PostMeta({ p }: { p: Pick<BlogPost, 'publishedDate' | 'readTime'> }) {
  return (
    <>
      <time dateTime={p.publishedDate}>{formatDate(p.publishedDate)}</time>
      {p.readTime && <> · {p.readTime}</>}
    </>
  )
}

export function PostCard({ p, level = 2 }: { p: PostSummary; level?: 2 | 3 }) {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <article className="ws-post">
      <Link href={`/blog/${p.slug}`} className="ws-post__link">
        <span className="ws-post__cat">{categoryName(p)}</span>
        <H className="ws-post__title">{p.title}</H>
        <p className="ws-small ws-post__desc">{p.excerpt}</p>
        <p className="ws-post__meta">
          <PostMeta p={p} />
        </p>
      </Link>
    </article>
  )
}
