import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidateTag } from 'next/cache'

function safeRevalidateTag(tag: string): void {
  try {
    revalidateTag(tag)
  } catch {
    // revalidateTag only works inside a Next.js request context.
    // Skip quietly when running from standalone scripts (seed, migrate).
  }
}

/**
 * Revalidation hooks for a slugged collection. Each change clears the item's
 * own tag (`<prefix>-<slug>`), the list tag (`<prefix>s`) and any extra tags,
 * such as `global_header` for collections that feed the navigation.
 */
export function revalidateBySlug(prefix: string, extraTags: string[] = []) {
  const tags = (slug?: string | null) => [
    ...(slug ? [`${prefix}-${slug}`] : []),
    `${prefix}s`,
    ...extraTags,
  ]

  const afterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req: { payload, context } }) => {
    if (context.disableRevalidate) return doc
    payload.logger.info(`Revalidating ${prefix}: ${doc.slug}`)
    tags(doc.slug).forEach(safeRevalidateTag)
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) safeRevalidateTag(`${prefix}-${previousDoc.slug}`)
    return doc
  }

  const afterDelete: CollectionAfterDeleteHook = ({ doc, req: { context } }) => {
    if (context.disableRevalidate) return doc
    tags(doc?.slug).forEach(safeRevalidateTag)
    return doc
  }

  return { afterChange, afterDelete }
}
