import type { CollectionConfig } from 'payload'
import { revalidateTag } from 'next/cache'

import { authenticated } from '../../access/authenticated'

/** Categories appear on every blog listing and post, so a change clears the blog cache. */
const revalidateCategories = ({ doc, req: { context } }: { doc: unknown; req: { context: Record<string, unknown> } }) => {
  if (!context.disableRevalidate) {
    try {
      revalidateTag('blog-categories')
      revalidateTag('blog-posts')
    } catch {
      // revalidateTag only works inside a Next.js request (not in seeds or migrations).
    }
  }
  return doc
}

export const BlogCategories: CollectionConfig = {
  slug: 'blog-categories',
  admin: {
    group: 'Blog',
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'order'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'URL slug. Auto-generated from name.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (!value && data?.name) {
              return (data.name as string)
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
            }
            return value
          },
        ],
      },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Display order. Lower numbers appear first.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        rows: 2,
        description:
          'Optional. The intro under the title on this category\u2019s page. Empty: the article count (Blog → Blog page → "Category page: intro").',
      },
    },
    {
      name: 'meta',
      type: 'group',
      label: 'SEO',
      admin: {
        description: 'Optional. Empty fields use the category wording in Blog → Blog page → SEO.',
      },
      fields: [
        { name: 'title', type: 'text', label: 'Page title' },
        { name: 'description', type: 'textarea', label: 'Description', admin: { rows: 2 } },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateCategories],
    afterDelete: [revalidateCategories],
  },
}
