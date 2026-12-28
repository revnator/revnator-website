import Link from 'next/link'

import type { BlogCategory } from '@/payload-types'
import { PAGE_SIZE, type PostListItem } from '@/lib/v2/blog'
import type { BlogText } from '@/lib/v2/blogDocsText'
import { fill } from '@/lib/v2/siteText'
import { Icon } from '../Icon'
import { categoryName, PostCard, PostMeta } from './PostCard'

type Props = {
  posts: PostListItem[]
  categories: BlogCategory[]
  page?: number
  category?: BlogCategory
  text: BlogText['text']
}

// Page one holds the featured post plus a full grid, so it takes one extra
// post; later pages hold PAGE_SIZE each. This keeps every grid row full.
const FIRST = PAGE_SIZE + 1
export const pageCount = (n: number) => 1 + Math.max(0, Math.ceil((n - FIRST) / PAGE_SIZE))
const pageSlice = <T,>(list: T[], page: number) =>
  page === 1 ? list.slice(0, FIRST) : list.slice(FIRST + (page - 2) * PAGE_SIZE, FIRST + (page - 1) * PAGE_SIZE)
const pageHref = (n: number) => (n === 1 ? '/blog' : `/blog/page/${n}`)

/**
 * Blog listing, ported from v2: category links (with the current one marked),
 * a featured first post on page one, a grid of cards and numbered pages.
 * A category shows all its posts on one page.
 */
export function BlogIndex({ posts, categories, page = 1, category, text: t }: Props) {
  const inCat = (c: BlogCategory) => posts.some((p) => typeof p.category === 'object' && p.category?.id === c.id)
  const shownCats = categories.filter(inCat)
  const list = category
    ? posts.filter((p) => typeof p.category === 'object' && p.category?.id === category.id)
    : posts
  const pages = category ? 1 : pageCount(list.length)
  const items = category ? list : pageSlice(list, page)
  const [featured, ...rest] = page === 1 && !category ? items : [null, ...items]

  return (
    <section className="ws-section ws-blog">
      <div className="ws-wrap">
        <div className="ws-head">
          <p className="ws-eyebrow">{t.eyebrow}</p>
          <h1 className="ws-h1">{category ? category.name : t.title}</h1>
          <p className="ws-lead">
            {category
              ? category.description?.trim() ||
                fill(list.length === 1 ? t.categoryLeadOne : t.categoryLeadMany, {
                  count: String(list.length),
                  category: category.name.toLowerCase(),
                })
              : t.lead}
          </p>
        </div>

        {shownCats.length > 1 && (
          <nav className="ws-cats" aria-label="Categories">
            <ul>
              <li>
                <Link href="/blog" aria-current={!category ? 'page' : undefined}>
                  {t.allLabel}
                </Link>
              </li>
              {shownCats.map((c) => (
                <li key={c.id}>
                  <Link href={`/blog/category/${c.slug}`} aria-current={category?.id === c.id ? 'page' : undefined}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {featured && (
          <article className="ws-featured ws-field ws-field--section">
            <Link href={`/blog/${featured.slug}`} className="ws-featured__link">
              <span className="ws-eyebrow ws-eyebrow--on-dark">{t.featuredLabel} · {categoryName(featured)}</span>
              <h2 className="ws-h2">{featured.title}</h2>
              <p className="ws-lead">{featured.excerpt}</p>
              <p className="ws-featured__meta">
                <PostMeta p={featured} />
                <span className="ws-featured__go">
                  {t.readLabel} <Icon name="arrow-right" size={16} />
                </span>
              </p>
            </Link>
          </article>
        )}

        {items.length === 0 ? (
          <p className="ws-lead">{t.emptyText}</p>
        ) : (
          <div className="ws-posts">{rest.map((p) => p && <PostCard key={p.slug} p={p} />)}</div>
        )}

        {pages > 1 && (
          <nav className="rv-pagination ws-pages" aria-label="Pages">
            {page > 1 && (
              <Link className="rv-btn rv-btn--neutral" href={pageHref(page - 1)} rel="prev">
                <span className="rv-visually-hidden">Previous page</span>
                <Icon name="chevron-right" size={16} className="ws-flip" />
              </Link>
            )}
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                className="rv-btn rv-btn--neutral"
                href={pageHref(n)}
                aria-current={n === page ? 'page' : undefined}
              >
                <span className="rv-visually-hidden">Page </span>
                {n}
              </Link>
            ))}
            {page < pages && (
              <Link className="rv-btn rv-btn--neutral" href={pageHref(page + 1)} rel="next">
                <span className="rv-visually-hidden">Next page</span>
                <Icon name="chevron-right" size={16} />
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  )
}
