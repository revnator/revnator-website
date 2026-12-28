import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { designIcon } from '../../fields/designIcon'
import { isPublishedField, orderField, seoTab, slugFromField, textList } from '../../fields/v2'
import { pageTextTab } from '../../fields/pageText'
import { revalidateBySlug } from '../../hooks/revalidateBySlug'

const { afterChange, afterDelete } = revalidateBySlug('capability', ['global_header', 'global_footer'])

/**
 * Level 1 of the platform: Capability (6) > Module (12) > Feature.
 * Each capability page lives at /platform/<slug> and lists its modules,
 * which point here through `modules.capability`.
 */
export const Capabilities: CollectionConfig = {
  slug: 'capabilities',
  labels: { singular: 'Capability', plural: 'Capabilities' },
  admin: {
    group: 'Platform',
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'status', 'order', 'isPublished'],
    description: 'The six groups of the platform, such as Data and Operations. Each one contains modules.',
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
    summary: true,
    status: true,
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
                {
                  name: 'name',
                  type: 'text',
                  required: true,
                  admin: { width: '50%', description: 'One or two words, such as "Operations".' },
                },
                designIcon({ required: true, width: '50%' }),
              ],
            },
            {
              name: 'summary',
              type: 'textarea',
              required: true,
              admin: { description: 'One line for cards and the Platform menu.' },
            },
            {
              name: 'lead',
              type: 'textarea',
              required: true,
              admin: { description: 'The paragraph under the title on the capability page.' },
            },
            {
              name: 'status',
              type: 'select',
              defaultValue: 'live',
              options: [
                { label: 'Live', value: 'live' },
                { label: 'Beta', value: 'beta' },
              ],
            },
          ],
        },
        {
          label: 'Features',
          description: 'What this capability does, shown as cards under "What it does".',
          fields: [
            {
              name: 'features',
              type: 'array',
              labels: { singular: 'Feature', plural: 'Features' },
              admin: { initCollapsed: true },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
                    designIcon({ width: '50%' }),
                  ],
                },
                { name: 'text', type: 'textarea', required: true },
                {
                  name: 'module',
                  type: 'relationship',
                  relationTo: 'modules',
                  admin: { description: 'Optional. Link the card to the module page that covers it.' },
                },
              ],
            },
            textList('outcomes', { label: 'Outcomes', description: 'What teams get, shown as a checklist.' }),
            {
              name: 'teams',
              type: 'relationship',
              relationTo: 'solutions',
              hasMany: true,
              admin: { description: 'The teams that use this capability ("Used by marketing and sales").' },
            },
          ],
        },
        {
          label: 'Modules',
          fields: [
            {
              name: 'modules',
              type: 'join',
              collection: 'modules',
              on: 'capability',
              defaultSort: 'order',
              admin: {
                description: 'Modules in this capability. To move a module, change its Capability field.',
                defaultColumns: ['name', 'slug', 'order'],
              },
            },
          ],
        },
        pageTextTab('capability'),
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
