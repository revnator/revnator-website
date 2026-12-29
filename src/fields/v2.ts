import type { ArrayField, Field, Tab, TextField } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
} from '@payloadcms/plugin-seo/fields'

/**
 * Field building blocks shared by the v2 collections and page blocks.
 * Keep labels in plain words: editors see them in the admin panel.
 */

/** Lower-case URL slug in the sidebar, generated from `from` when left empty. */
export const slugFromField = (from = 'name'): TextField => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: `Used in the URL. Generated from the ${from} when left empty.`,
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (value || typeof data?.[from] !== 'string') return value
        return (data[from] as string)
          .toLowerCase()
          .trim()
          .replace(/&/g, 'and')
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
      },
    ],
  },
})

export const orderField: Field = {
  name: 'order',
  type: 'number',
  defaultValue: 0,
  admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
}

export const isPublishedField: Field = {
  name: 'isPublished',
  type: 'checkbox',
  defaultValue: true,
  admin: { position: 'sidebar', description: 'Untick to hide this from the site without deleting it.' },
}

/** A list of plain strings, stored as rows with one `text` field. */
export const textList = (
  name: string,
  { label, description, maxRows }: { label?: string; description?: string; maxRows?: number } = {},
): ArrayField => ({
  name,
  label,
  type: 'array',
  maxRows,
  admin: { description, initCollapsed: true },
  labels: { singular: 'Item', plural: 'Items' },
  fields: [{ name: 'text', type: 'text', required: true }],
})

/** Eyebrow, title, text and a checklist: the alternating rows on detail pages. */
export const pointSections = (name = 'sections', description?: string): ArrayField => ({
  name,
  type: 'array',
  admin: { description, initCollapsed: true },
  labels: { singular: 'Section', plural: 'Sections' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', type: 'text', admin: { width: '30%', description: 'Short label above the title.' } },
        { name: 'title', type: 'text', required: true, admin: { width: '70%' } },
      ],
    },
    { name: 'text', type: 'textarea' },
    textList('points', { label: 'Checklist points' }),
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional screenshot. Recommended 1200×800px.' },
    },
  ],
})

export const faqItems = (name = 'items'): ArrayField => ({
  name,
  type: 'array',
  labels: { singular: 'Question', plural: 'Questions' },
  admin: { initCollapsed: true },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
})

export const factItems = (name = 'facts'): ArrayField => ({
  name,
  type: 'array',
  maxRows: 6,
  labels: { singular: 'Fact', plural: 'Facts' },
  admin: {
    initCollapsed: true,
    description: 'Short figures, such as "0–100" with "lead score on every contact". Only use numbers you can verify.',
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'value', type: 'text', required: true, admin: { width: '30%' } },
        { name: 'label', type: 'text', required: true, admin: { width: '70%' } },
      ],
    },
  ],
})

/** A plain link: a label and an internal path or full URL. */
export const plainLink = (name: string, label?: string, required = false): Field => ({
  name,
  label,
  type: 'group',
  admin: { hideGutter: true },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required, admin: { width: '50%' } },
        {
          name: 'href',
          type: 'text',
          required,
          admin: { width: '50%', description: 'A path such as /pricing, or a full URL.' },
        },
      ],
    },
  ],
})

/** Buttons for heroes and closing sections. */
export const actionsField = (name = 'actions'): ArrayField => ({
  name,
  type: 'array',
  maxRows: 2,
  labels: { singular: 'Button', plural: 'Buttons' },
  admin: { initCollapsed: true, description: 'Up to two buttons. The first is the main one.' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
        {
          name: 'href',
          type: 'text',
          required: true,
          admin: { width: '40%', description: 'A path such as /pricing, or a full URL.' },
        },
        {
          name: 'style',
          type: 'select',
          defaultValue: 'primary',
          admin: { width: '20%' },
          options: [
            { label: 'Main', value: 'primary' },
            { label: 'Outline', value: 'outline' },
          ],
        },
      ],
    },
  ],
})


/** The SEO tab used by every v2 collection. */
export const seoTab = (): Tab => ({
  name: 'meta',
  label: 'SEO',
  fields: [
    OverviewField({ titlePath: 'meta.title', descriptionPath: 'meta.description', imagePath: 'meta.image' }),
    MetaTitleField({ hasGenerateFn: true }),
    MetaImageField({ relationTo: 'media' }),
    MetaDescriptionField({}),
  ],
})
