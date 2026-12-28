import type { Field, GlobalConfig } from 'payload'

import { beforeAuto, navSourceOptions } from '../Header/config'
import { hideFields } from '../fields/hideFields'
import { revalidateFooter } from './hooks/revalidateFooter'
import { v1Tabs } from './v1Fields'

const linkRow = (name: string, description?: string, extra: Field[] = []): Field => ({
  name,
  type: 'array',
  admin: { initCollapsed: true, description },
  labels: { singular: 'Link', plural: 'Links' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'href', type: 'text', required: true, admin: { width: '50%' } },
      ],
    },
    ...extra,
  ],
})

const v2Fields: Field[] = [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'Columns',
        fields: [
          {
            name: 'columns',
            type: 'array',
            maxRows: 6,
            labels: { singular: 'Column', plural: 'Columns' },
            admin: { initCollapsed: true },
            fields: [
              {
                type: 'row',
                fields: [
                  { name: 'title', type: 'text', required: true, admin: { width: '50%' } },
                  {
                    name: 'source',
                    type: 'select',
                    defaultValue: 'manual',
                    options: navSourceOptions,
                    admin: { width: '50%' },
                  },
                ],
              },
              linkRow('links', 'With an automatic source, these links are added after the automatic ones.', [beforeAuto]),
            ],
          },
        ],
      },
      {
        label: 'Brand and legal',
        fields: [
          {
            name: 'description',
            label: 'Tagline',
            type: 'textarea',
            defaultValue: 'The revenue accelerator platform for lean teams.',
          },
          { name: 'contactEmail', type: 'email', defaultValue: 'sales@revnator.com' },
          {
            name: 'copyrightText',
            type: 'text',
            defaultValue: 'Revnator. All rights reserved.',
            admin: { description: 'The year is added in front automatically.' },
          },
          linkRow('bottomLinks', 'Small links in the bottom bar, next to the copyright line.'),
          {
            name: 'socialLinks',
            type: 'array',
            admin: {
              initCollapsed: true,
              description: 'Shown in the bottom bar. Links that are not a full https:// address are left out.',
            },
            fields: [
              {
                type: 'row',
                fields: [
                  {
                    name: 'platform',
                    type: 'select',
                    required: true,
                    admin: { width: '40%' },
                    options: [
                      { label: 'LinkedIn', value: 'linkedin' },
                      { label: 'X (Twitter)', value: 'twitter' },
                      { label: 'GitHub', value: 'github' },
                      { label: 'YouTube', value: 'youtube' },
                      { label: 'Facebook', value: 'facebook' },
                      { label: 'Instagram', value: 'instagram' },
                    ],
                  },
                  { name: 'href', type: 'text', required: true, admin: { width: '60%' } },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]

// Fields above that reuse v1 names, so their stored data carries over.
const reused = ['columns', 'description', 'copyrightText', 'bottomLinks', 'socialLinks']

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: {
    group: 'Settings',
    description: 'Footer columns, tagline and legal links.',
  },
  access: {
    read: () => true,
  },
  fields: [...v2Fields, ...hideFields(v1Tabs, reused)],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
