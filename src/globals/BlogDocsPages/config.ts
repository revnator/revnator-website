import type { GlobalAfterChangeHook, GlobalConfig } from 'payload'

import { revalidateTag } from 'next/cache'

import { pageTextTab } from '@/fields/pageText'

const revalidateGlobal =
  (slug: string): GlobalAfterChangeHook =>
  ({ doc, req: { payload, context } }) => {
    if (!context.disableRevalidate) {
      payload.logger.info(`Revalidating ${slug}`)
      try {
        revalidateTag(`global_${slug}`)
      } catch {
        // revalidateTag only works inside a Next.js request (not in seeds or migrations).
      }
    }
    return doc
  }

const TEXT_NOTE = 'Leave a field empty to use the wording shown in grey.'
const SEO_NOTE =
  'The title and description search engines and share previews show. "| Revnator" is added to the title. Leave a field empty to use the wording shown in grey.'

/** Blog → Blog page: the wording on /blog, the category pages and every post page. */
export const BlogPage: GlobalConfig = {
  slug: 'blog-page',
  label: 'Blog page',
  admin: {
    group: 'Blog',
    description: 'Headings and labels on the blog listing, category pages and post pages.',
  },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        pageTextTab('blog', { label: 'Text', name: 'text', description: TEXT_NOTE }),
        pageTextTab('blogSeo', { label: 'SEO', name: 'seo', description: SEO_NOTE }),
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal('blog-page')] },
}

/** Documentation → Docs page: the wording on /docs, every guide page and the sidebar. */
export const DocsPage: GlobalConfig = {
  slug: 'docs-page',
  label: 'Docs page',
  admin: {
    group: 'Documentation',
    description: 'Headings and labels on the documentation home, guide pages and sidebar.',
  },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        pageTextTab('docs', { label: 'Text', name: 'text', description: TEXT_NOTE }),
        pageTextTab('docsSeo', { label: 'SEO', name: 'seo', description: SEO_NOTE }),
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal('docs-page')] },
}
