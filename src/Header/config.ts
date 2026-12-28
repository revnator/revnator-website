import type { ArrayField, Field, GlobalConfig } from 'payload'

import { designIcon } from '../fields/designIcon'
import { hideFields } from '../fields/hideFields'
import { plainLink } from '../fields/v2'
import { revalidateHeader } from './hooks/revalidateHeader'
import { v1Tabs } from './v1Fields'

/** Where a menu group gets its links. "Manual" uses the links typed below it. */
export const navSourceOptions = [
  { label: 'Links typed below', value: 'manual' },
  { label: 'All capabilities', value: 'capabilities' },
  { label: 'All solutions (teams)', value: 'solutions' },
  { label: 'All use cases', value: 'useCases' },
  { label: 'All resource types', value: 'resourceTypes' },
]

/** Puts a typed link in front of the automatic ones instead of after them. */
export const beforeAuto: Field = {
  name: 'beforeAuto',
  type: 'checkbox',
  label: 'Show before the automatic links',
  admin: {
    description: 'Only matters when the group or column has an automatic source.',
  },
}

const navLinks: ArrayField = {
  name: 'links',
  type: 'array',
  labels: { singular: 'Link', plural: 'Links' },
  admin: {
    initCollapsed: true,
    description: 'With an automatic source, these links are added after the automatic ones.',
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required: true, admin: { width: '35%' } },
        { name: 'href', type: 'text', required: true, admin: { width: '40%', description: 'A path or full URL.' } },
        designIcon({ width: '25%', description: ' ' }),
      ],
    },
    { name: 'text', type: 'text', admin: { description: 'Optional one-line description under the label.' } },
    beforeAuto,
  ],
}

const v2Fields: Field[] = [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'Menu',
        description: 'The top navigation. Items with groups open a menu panel; items without groups are plain links.',
        fields: [
          {
            name: 'navItems',
            type: 'array',
            maxRows: 7,
            labels: { singular: 'Menu item', plural: 'Menu items' },
            admin: { initCollapsed: true },
            fields: [
              {
                type: 'row',
                fields: [
                  { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
                  {
                    name: 'href',
                    type: 'text',
                    admin: { width: '50%', description: 'Only for plain links. Leave empty when the item has groups.' },
                  },
                ],
              },
              {
                name: 'groups',
                type: 'array',
                maxRows: 3,
                labels: { singular: 'Group', plural: 'Groups' },
                admin: { initCollapsed: true, description: 'Columns in the menu panel.' },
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
                  navLinks,
                ],
              },
              {
                name: 'feature',
                type: 'group',
                label: 'Featured card',
                admin: { description: 'Optional card on the right of the menu panel.' },
                fields: [
                  {
                    type: 'row',
                    fields: [
                      { name: 'eyebrow', type: 'text', admin: { width: '30%' } },
                      { name: 'title', type: 'text', admin: { width: '40%' } },
                      { name: 'href', type: 'text', admin: { width: '30%' } },
                    ],
                  },
                  {
                    name: 'linkLabel',
                    type: 'text',
                    admin: { placeholder: 'Read more', description: 'The words at the foot of the card. Empty shows "Read more".' },
                  },
                ],
              },
              plainLink('overview', 'Link at the foot of the panel'),
            ],
          },
        ],
      },
      {
        label: 'Buttons',
        description:
          'The two buttons in the header. The same pair is used in page heroes and in the footer, so change them here once.',
        fields: [
          {
            type: 'row',
            fields: [
              {
                name: 'primaryCtaText',
                label: 'Main button text',
                type: 'text',
                defaultValue: 'Sign up for beta',
                admin: { width: '50%' },
              },
              {
                name: 'primaryCtaHref',
                label: 'Main button link',
                type: 'text',
                defaultValue: '/get-started',
                admin: { width: '50%' },
              },
            ],
          },
          {
            type: 'row',
            fields: [
              // Stored in the v1 "login" columns, so existing data carries over.
              {
                name: 'loginText',
                label: 'Second button text',
                type: 'text',
                defaultValue: 'Book a demo',
                admin: { width: '50%', description: 'The quieter button. Leave empty to hide it.' },
              },
              {
                name: 'loginHref',
                label: 'Second button link',
                type: 'text',
                defaultValue: '/contact?intent=demo',
                admin: { width: '50%' },
              },
            ],
          },
        ],
      },
    ],
  },
]

// The v1 button fields are reused above, so they are not hidden.
const reused = ['loginText', 'loginHref', 'primaryCtaText', 'primaryCtaHref']

export const Header: GlobalConfig = {
  slug: 'header',
  admin: {
    group: 'Settings',
    description: 'The site navigation and its buttons.',
  },
  access: {
    read: () => true,
  },
  fields: [...v2Fields, ...hideFields(v1Tabs, reused)],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
