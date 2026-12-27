import type { CollectionConfig, Condition } from 'payload'

import { authenticated } from '../../access/authenticated'
import { factItems, isPublishedField, pointSections, seoTab, slugFromField, textList } from '../../fields/v2'
import { revalidateBySlug } from '../../hooks/revalidateBySlug'

const { afterChange, afterDelete } = revalidateBySlug('resource', ['global_header'])

/**
 * Resource types. The value is the URL segment (/resources/<type>/<slug>),
 * so changing a value breaks links. Labels are what visitors see.
 */
export const resourceTypeOptions = [
  { label: 'Ebook', value: 'ebooks' },
  { label: 'Report', value: 'whitepapers' },
  { label: 'Template', value: 'templates' },
  { label: 'Webinar', value: 'webinars' },
  { label: 'Customer story', value: 'case-studies' },
] as const

export type ResourceType = (typeof resourceTypeOptions)[number]['value']

const isType =
  (...types: ResourceType[]): Condition =>
  (data) =>
    types.includes(data?.type)
const gated = isType('ebooks', 'whitepapers', 'templates', 'webinars')

/**
 * Every downloadable or readable resource in one collection, as on the v2
 * site. Replaces the six v1 collections (ebooks, whitepapers, templates,
 * webinars, case studies, success stories) once their pages move over.
 */
export const Resources: CollectionConfig = {
  slug: 'resources',
  labels: { singular: 'Resource', plural: 'Resources' },
  admin: {
    group: 'Resources',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'featured', 'isPublished', 'publishedAt'],
    description: 'Ebooks, reports, templates, webinars and customer stories.',
    listSearchableFields: ['title', 'summary'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    type: true,
    summary: true,
    cover: true,
  },
  defaultSort: '-publishedAt',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              type: 'row',
              fields: [
                {
                  name: 'type',
                  type: 'select',
                  required: true,
                  index: true,
                  options: [...resourceTypeOptions],
                  admin: { width: '50%', description: 'Sets the URL and the layout of the page.' },
                },
                {
                  name: 'featured',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: {
                    width: '50%',
                    style: { alignSelf: 'flex-end' },
                    description: 'Shown in the Resources menu and at the top of /resources. Tick one only.',
                  },
                },
              ],
            },
            {
              name: 'summary',
              type: 'textarea',
              required: true,
              admin: { description: 'One or two sentences for cards and search results.' },
            },
            {
              name: 'intro',
              type: 'textarea',
              admin: { description: 'The opening paragraph on the resource page.', condition: gated },
            },
            {
              name: 'cover',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Optional cover image. Recommended 1200×800px.' },
            },
            textList('details', {
              label: 'Details',
              description: 'Short facts shown under the title, such as "45 pages" or "On demand".',
              maxRows: 4,
            }),
          ],
        },
        {
          label: 'Contents',
          fields: [
            {
              ...textList('inside', { label: "What's inside", description: 'Shown as a checklist.' }),
              admin: { initCollapsed: true, description: 'Shown as a checklist.', condition: isType('ebooks', 'templates', 'webinars') },
            },
            {
              ...factItems('findings'),
              admin: {
                initCollapsed: true,
                description: 'Headline figures from the report. Every figure must come from the research itself.',
                condition: isType('whitepapers'),
              },
            },
            {
              ...textList('contents', { label: 'Table of contents' }),
              admin: { initCollapsed: true, condition: isType('whitepapers') },
            },
            {
              name: 'bestFor',
              type: 'text',
              admin: { description: 'Who the template is for.', condition: isType('templates') },
            },
            {
              name: 'preview',
              type: 'textarea',
              admin: {
                description: 'A short excerpt of the template, shown as plain text.',
                rows: 10,
                condition: isType('templates'),
              },
            },
            {
              name: 'hosts',
              type: 'array',
              labels: { singular: 'Host', plural: 'Hosts' },
              admin: { initCollapsed: true, condition: isType('webinars') },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
                    { name: 'role', type: 'text', admin: { width: '50%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Customer story',
          description: 'Only used when the type is "Customer story".',
          fields: [
            {
              name: 'customer',
              type: 'group',
              admin: { condition: isType('case-studies') },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', admin: { width: '50%' } },
                    { name: 'industry', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'size', type: 'text', admin: { width: '50%', description: 'Such as "15 people".' } },
                    { name: 'logo', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
                  ],
                },
              ],
            },
            {
              ...factItems('stats'),
              admin: {
                initCollapsed: true,
                description: 'Results figures. The customer must approve every number.',
                condition: isType('case-studies'),
              },
            },
            {
              ...pointSections('storySections'),
              admin: { initCollapsed: true, condition: isType('case-studies') },
            },
            {
              name: 'quote',
              type: 'group',
              admin: { condition: isType('case-studies') },
              fields: [
                { name: 'text', type: 'textarea' },
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', admin: { width: '50%' } },
                    { name: 'role', type: 'text', admin: { width: '50%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Download',
          description: 'Ebooks, reports, templates and webinars are given out after a short form.',
          fields: [
            {
              name: 'downloadUrl',
              type: 'text',
              admin: {
                condition: gated,
                description:
                  'Link to the file or recording, sent after the form. Leave empty to collect requests only.',
              },
            },
          ],
        },
        seoTab(),
      ],
    },
    slugFromField('title'),
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
    isPublishedField,
  ],
  hooks: {
    afterChange: [afterChange],
    afterDelete: [afterDelete],
  },
}
