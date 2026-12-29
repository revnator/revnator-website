import type { GlobalAfterChangeHook } from 'payload'
import { revalidateTag } from 'next/cache'

/**
 * Every page reads this global through the header and footer menus (the
 * resource type names), so clearing its tag refreshes those pages too.
 */
export const revalidateResourcesPage: GlobalAfterChangeHook = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info('Revalidating resources-page')
    try {
      revalidateTag('global_resources-page')
    } catch {
      // revalidateTag only works inside a Next.js request (not in seeds or migrations).
    }
  }

  return doc
}
