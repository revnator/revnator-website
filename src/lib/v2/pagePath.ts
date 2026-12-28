/**
 * Where a page from the Pages collection is served. Most pages live at
 * /<slug>; these are the exceptions. Keep this file free of server imports:
 * the admin preview button and the revalidate hooks both use it.
 */
const SPECIAL: Record<string, string> = {
  home: '/',
  'for-agencies': '/for/agencies',
  'contact-thanks': '/contact/thanks',
}

export const pagePath = (slug: string | null | undefined): string =>
  !slug ? '/' : (SPECIAL[slug] ?? `/${slug}`)

/** Slugs the /[slug] route must not serve, because another route does. */
export const RESERVED_PAGE_SLUGS = new Set(Object.keys(SPECIAL))
