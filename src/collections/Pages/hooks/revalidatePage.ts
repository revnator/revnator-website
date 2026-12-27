import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'
import { pagePath } from '../../../lib/v2/pagePath'

// v2 pages are read through unstable_cache with the tags `page-<slug>` and
// `pages` (src/lib/v2/pages.ts). Clearing the tags covers pages served under
// another path, such as `for-agencies` at /for/agencies.
function refresh(slug: string | null | undefined): void {
  try {
    if (slug) revalidateTag(`page-${slug}`)
    revalidateTag('pages')
    revalidateTag('pages-sitemap')
    revalidatePath(pagePath(slug))
  } catch {
    // Outside a Next.js request (seed and migrate scripts) there is nothing to clear.
  }
}

export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      payload.logger.info(`Revalidating page: ${doc.slug}`)
      refresh(doc.slug)
    }

    // Unpublished or renamed: clear the old entry too.
    if (
      previousDoc?._status === 'published' &&
      (doc._status !== 'published' || previousDoc.slug !== doc.slug)
    ) {
      refresh(previousDoc.slug)
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) refresh(doc?.slug)
  return doc
}
