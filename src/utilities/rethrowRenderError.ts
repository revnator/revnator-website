import { unstable_rethrow } from 'next/navigation'

/**
 * Call at the top of a page's `catch` block, before rendering a fallback.
 *
 * Frontend pages are statically rendered and cached (ISR). If a page caught a database
 * error and rendered its "could not load" fallback, that fallback would be cached and
 * served to every visitor until the next revalidation. Rethrowing instead means:
 *  - during `next build`, the build fails loudly instead of deploying broken pages;
 *  - during a background revalidation, Next.js keeps serving the last good version.
 *
 * Next.js control-flow errors (notFound(), redirect()) are always rethrown so they are
 * not swallowed by the page's catch block. In development the fallback still renders.
 *
 * CI sets BUILD_ALLOW_DB_FALLBACK=true because it builds without a database to check
 * that the app compiles. Never set it on Netlify.
 */
export function rethrowRenderError(error: unknown): void {
  unstable_rethrow(error)
  if (process.env.NODE_ENV === 'production' && process.env.BUILD_ALLOW_DB_FALLBACK !== 'true') {
    throw error
  }
}
