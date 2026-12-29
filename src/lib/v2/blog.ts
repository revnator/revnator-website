import { unstable_cache } from 'next/cache'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'

import type { BlogCategory, BlogPost } from '@/payload-types'
import type { PostSummary } from '@/components/site/blog/PostCard'

/** Cards per listing page, as in v2. */
export const PAGE_SIZE = 12

const live = (): Where[] => [
  { status: { equals: 'published' } },
  { publishedDate: { less_than_equal: new Date().toISOString() } },
]

export type PostListItem = PostSummary & { id: number; tags?: BlogPost['tags'] }

/** Every published post as a card, newest first. */
export const getPostList = unstable_cache(
  async (): Promise<PostListItem[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'blog-posts',
      where: { and: live() },
      sort: '-publishedDate',
      limit: 1000,
      depth: 1,
      select: { title: true, slug: true, excerpt: true, publishedDate: true, category: true, readTime: true, tags: true },
    })
    return docs as PostListItem[]
  },
  ['v2-blog-post-list'],
  { tags: ['blog-posts', 'blog-categories'] },
)

/** All blog categories, in their set order. */
export const getBlogCategories = unstable_cache(
  async (): Promise<BlogCategory[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({ collection: 'blog-categories', sort: 'order', limit: 100, depth: 0 })
    return docs
  },
  ['v2-blog-categories'],
  { tags: ['blog-categories'] },
)

export const getBlogPost = (slug: string) =>
  unstable_cache(
    async (): Promise<BlogPost | null> => {
      const payload = await getPayload({ config })
      const { docs } = await payload.find({
        collection: 'blog-posts',
        where: { and: [{ slug: { equals: slug } }, ...live()] },
        limit: 1,
        depth: 2,
      })
      return docs[0] ?? null
    },
    [`v2-blog-post-${slug}`],
    { tags: [`blog-post-${slug}`, 'blog-posts'] },
  )()

const catId = (p: Pick<BlogPost, 'category'>) =>
  typeof p.category === 'object' && p.category ? p.category.id : p.category

/**
 * Up to three posts to read next: the editor's picks first, then the posts
 * that share the category and the most tags, newest first.
 */
export function relatedPosts(post: BlogPost, all: PostListItem[], n = 3): PostSummary[] {
  // Look picks up in the live list: drafts and future posts drop out, and the
  // card gets its category and date (relationship population omits them).
  const byId = new Map(all.map((o) => [o.id, o]))
  const picked = (post.relatedPosts ?? [])
    .map((r) => byId.get(typeof r === 'object' && r !== null ? r.id : r))
    .filter((o): o is PostListItem => Boolean(o) && o!.id !== post.id)
  const tags = new Set((post.tags ?? []).map((t) => t.text))
  const score = (o: PostListItem) =>
    (catId(o) === catId(post) ? 2 : 0) + (o.tags ?? []).filter((t) => tags.has(t.text)).length
  const pickedIds = new Set(picked.map((p) => p.id))
  const rest = all
    .filter((o) => o.id !== post.id && !pickedIds.has(o.id))
    .map((o) => ({ o, s: score(o) }))
    .sort((a, b) => b.s - a.s || (a.o.publishedDate < b.o.publishedDate ? 1 : -1))
    .map(({ o }) => o)
  return [...picked, ...rest].slice(0, n)
}
