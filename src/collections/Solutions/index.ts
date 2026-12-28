import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { designIcon } from '../../fields/designIcon'
import { isPublishedField, orderField, seoTab, slugFromField, textList } from '../../fields/v2'
import { pageTextTab } from '../../fields/pageText'
import { revalidateBySlug } from '../../hooks/revalidateBySlug'

const { afterChange, afterDelete } = revalidateBySlug('solution', ['global_header', 'global_footer'])

/** Solutions by team: Marketing, Sales, Operations, Leadership. Pages at /solutions/<slug>. */
export const Solutions: CollectionConfig = {
  slug: 'solutions',
  labels: { singular: 'Solution', plural: 'Solutions' },
  admin: {
    group: 'Solutions',
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'role', 'order', 'isPublished'],
    description: 'One page per team that uses Revnator.',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  defaultPopulate: {
    name: true,
    slug: true,
    icon: true,
    role: true,
    gets: true,
  },
  defaultSort: 'order',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', type: 'text', required: true, admin: { width: '50%', description: 'The team, such as "Sales".' } },
                designIcon({ required: true, width: '50%' }),
              ],
            },
            {
              name: 'role',
              type: 'text',
              required: true,
              admin: { description: 'What this team does for revenue, such as "Converts demand".' },
            },
            {
              name: 'gets',
              type: 'text',
              required: true,
              admin: { description: 'One line: what the team gets back. Also the page title.' },
            },
            {
              name: 'lead',
              type: 'textarea',
              required: true,
              admin: { description: 'The paragraph under the title.' },
            },
            textList('brings', {
              label: 'What the team brings',
              description: 'Two or three words each, such as "Form fills". Shown as tags.',
              maxRows: 4,
            }),
          ],
        },
        {
          label: 'Before and after',
          fields: [
            {
              name: 'problems',
              type: 'array',
              labels: { singular: 'Row', plural: 'Rows' },
              admin: { initCollapsed: true },
              fields: [
                { name: 'before', type: 'text', required: true, label: 'Without Revnator' },
                { name: 'after', type: 'text', required: true, label: 'With Revnator' },
              ],
            },
          ],
        },
        {
          label: 'Jobs',
          description: 'The main jobs this team does in Revnator. Four works best.',
          fields: [
            {
              name: 'jobs',
              type: 'array',
              labels: { singular: 'Job', plural: 'Jobs' },
              admin: { initCollapsed: true },
              fields: [
                { name: 'name', type: 'text', required: true },
                { name: 'text', type: 'textarea', required: true },
                {
                  name: 'capability',
                  type: 'relationship',
                  relationTo: 'capabilities',
                  admin: { description: 'The capability this job uses. Shown as a link.' },
                },
              ],
            },
          ],
        },
        pageTextTab('solution'),
        seoTab(),
      ],
    },
    slugFromField('name'),
    orderField,
    isPublishedField,
  ],
  hooks: {
    afterChange: [afterChange],
    afterDelete: [afterDelete],
  },
}
