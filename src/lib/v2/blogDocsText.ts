// The blog and docs wording from Blog → Blog page and Documentation → Docs
// page. Every empty field falls back to PAGE_TEXT, and a missing database
// (CI builds) gives the defaults too.

import { getCachedGlobal } from '@/utilities/getGlobals'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

import { pageText, type PageText } from './pageText'

async function read<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load()
  } catch (error) {
    rethrowRenderError(error)
    return null
  }
}

export type BlogText = { text: PageText<'blog'>; seo: PageText<'blogSeo'> }
export type DocsText = { text: PageText<'docs'>; seo: PageText<'docsSeo'> }

/** Placeholders such as {count} stay in the text, for the page to fill per item. */
export async function getBlogText(): Promise<BlogText> {
  const g = await read(getCachedGlobal('blog-page'))
  return { text: pageText('blog', g?.text, {}), seo: pageText('blogSeo', g?.seo, {}) }
}

export async function getDocsText(): Promise<DocsText> {
  const g = await read(getCachedGlobal('docs-page'))
  return { text: pageText('docs', g?.text, {}), seo: pageText('docsSeo', g?.seo, {}) }
}
