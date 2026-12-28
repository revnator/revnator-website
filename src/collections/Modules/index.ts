import type { CollectionConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
} from '@payloadcms/plugin-seo/fields'
import { authenticated } from '../../access/authenticated'
import { revalidateModule, revalidateModuleDelete } from './hooks/revalidateModule'
import { lucideIconOptions } from '../../fields/iconOptions'
import { designIcon } from '../../fields/designIcon'
import { factItems, pointSections, textList } from '../../fields/v2'
import { pageTextTab } from '../../fields/pageText'
import { FLOW_NODES } from '../../lib/v2/flow'

export const Modules: CollectionConfig = {
  slug: 'modules',
  admin: {
    group: 'Platform',
    useAsTitle: 'name',
    defaultColumns: ['name', 'capability', 'slug', 'order', 'isPublished'],
    description: 'The twelve modules, such as Contacts and Pipeline. Each belongs to one capability.',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  defaultPopulate: {
    name: true,
    shortName: true,
    slug: true,
    icon: true,
    designIcon: true,
    capability: true,
    lead: true,
    heroDescription: true,
    meta: {
      image: true,
      description: true,
    },
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // ── v2 tabs: what the rebranded module page reads ──
        {
          label: 'Page',
          description: 'The module page at /platform/<capability>/<module>.',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'capability',
                  type: 'relationship',
                  relationTo: 'capabilities',
                  index: true,
                  admin: { width: '50%', description: 'The capability this module belongs to. Sets the URL.' },
                },
                {
                  name: 'shortName',
                  type: 'text',
                  admin: { width: '50%', description: 'Short name for menus and cards, such as "Contacts".' },
                },
              ],
            },
            designIcon({ name: 'designIcon', label: 'Icon', width: '50%' }),
            {
              name: 'pageTitle',
              type: 'text',
              admin: { description: 'The page heading, such as "Every contact scored, ranked and ready to work".' },
            },
            {
              name: 'lead',
              type: 'textarea',
              admin: { description: 'The paragraph under the heading. Also used on cards.' },
            },
            textList('highlights', {
              label: 'Highlights',
              description: 'Short phrases shown in a strip under the hero. Five works best.',
              maxRows: 6,
            }),
          ],
        },
        {
          label: 'Sections',
          fields: [pointSections('sections', 'Alternating rows: what the module does, one topic per row. Each row can carry a screenshot.')],
        },
        {
          label: 'Explainer and screens',
          description: 'How the module page shows where the module fits, and what it looks like.',
          fields: [
            {
              name: 'screenshot',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'The main application screen for this module, shown under the hero. A real screenshot only: PNG, 1600px wide. Write alt text that says what the screen shows.',
              },
            },
            {
              name: 'screenshotCaption',
              type: 'text',
              admin: { description: 'One line under the screenshot, such as "The contact record, with the lead score and timeline".' },
            },
            {
              name: 'explainer',
              type: 'group',
              admin: {
                description:
                  'The revenue flow diagram on the module page. Pick the steps this module handles; they are highlighted. Leave empty to use the default for this module.',
              },
              fields: [
                {
                  name: 'nodes',
                  label: 'Steps this module handles',
                  type: 'select',
                  hasMany: true,
                  options: FLOW_NODES.map((n) => ({ label: n.label, value: n.key })),
                },
                {
                  name: 'caption',
                  type: 'textarea',
                  admin: { description: 'One or two sentences under the diagram: what this module does at that step.' },
                },
              ],
            },
          ],
        },
        {
          label: 'Compare and facts',
          fields: [
            {
              name: 'compare',
              type: 'array',
              maxRows: 3,
              labels: { singular: 'Comparison', plural: 'Comparisons' },
              admin: {
                initCollapsed: true,
                description: 'How this module compares with tools buyers know. Check every claim before publishing.',
              },
              fields: [
                { name: 'vs', type: 'text', required: true, label: 'Compared with' },
                { name: 'text', type: 'textarea', required: true },
              ],
            },
            factItems('facts'),
            {
              name: 'docSections',
              type: 'relationship',
              relationTo: 'doc-sections',
              hasMany: true,
              admin: { description: 'Documentation sections linked under "Set it up".' },
            },
          ],
        },
        pageTextTab('module'),

        // ── v1 tabs: read by the old module page until phase 3 replaces it ──
        // ── Tab 1: Basic Info ──
        {
          label: 'v1 · Basic info',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
              admin: {
                description: "Module name (e.g., 'Contact Lifecycle Management')",
              },
            },
            {
              name: 'badge',
              type: 'text',
              required: true,
              defaultValue: 'MODULE',
              admin: {
                description:
                  "Category badge shown on the module page (e.g., 'CRM', 'EMAIL', 'PIPELINE')",
              },
            },
            {
              name: 'icon',
              type: 'select',
              required: true,
              options: lucideIconOptions,
              admin: {
                description:
                  'Lucide icon used in headers, related modules, and platform grid',
              },
            },
            {
              name: 'shortDescription',
              type: 'text',
              admin: {
                description:
                  'Short description for cards and grids (~80 chars). Falls back to heroDescription if empty.',
              },
            },
            {
              name: 'cardFeatures',
              type: 'array',
              maxRows: 5,
              admin: {
                description:
                  'Short feature bullets shown on platform overview cards (3 recommended)',
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'text',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'order',
              type: 'number',
              defaultValue: 0,
              admin: {
                description:
                  'Display order in lists. Lower numbers appear first.',
              },
            },
            {
              name: 'isPublished',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description:
                  'Uncheck to hide this module from the site without deleting it',
              },
            },
          ],
        },

        // ── Tab 2: Hero ──
        {
          label: 'v1 · Hero',
          fields: [
            {
              name: 'heroHeading',
              type: 'text',
              required: true,
              admin: {
                description:
                  "Main heading on the module page hero (e.g., 'Manage every contact, from first touch to closed deal')",
              },
            },
            {
              name: 'heroDescription',
              type: 'textarea',
              required: true,
              admin: {
                description: '1-2 sentence description below the heading',
              },
            },
            {
              name: 'heroPrimaryCtaText',
              type: 'text',
              defaultValue: 'Start free trial',
            },
            {
              name: 'heroPrimaryCtaHref',
              type: 'text',
              defaultValue: '/get-started',
            },
            {
              name: 'heroSecondaryCtaText',
              type: 'text',
              defaultValue: 'See all features',
            },
            {
              name: 'heroSecondaryCtaHref',
              type: 'text',
              defaultValue: '#features',
            },
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Recommended: 1200\u00D7800px (PNG or JPG). Product screenshot for module hero. Falls back to placeholder if empty.',
              },
            },
          ],
        },

        // ── Tab 3: Capabilities Strip ──
        {
          label: 'v1 · Strip',
          fields: [
            {
              name: 'capabilities',
              type: 'array',
              required: true,
              minRows: 3,
              maxRows: 6,
              admin: {
                description:
                  '5-6 quick-glance capabilities shown in a horizontal strip below the hero',
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'icon',
                  type: 'select',
                  required: true,
                  options: lucideIconOptions,
                },
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },

        // ── Tab 4: Feature Blocks ──
        {
          label: 'v1 · Feature blocks',
          fields: [
            {
              name: 'featureBlocks',
              type: 'array',
              required: true,
              minRows: 2,
              maxRows: 6,
              admin: { initCollapsed: true },
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  required: true,
                  admin: {
                    description:
                      "Section label like 'ORGANIZE', 'SEGMENT', 'CUSTOMIZE'",
                  },
                },
                {
                  name: 'heading',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  required: true,
                },
                {
                  name: 'features',
                  type: 'array',
                  required: true,
                  minRows: 2,
                  maxRows: 8,
                  fields: [
                    {
                      name: 'text',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
                {
                  name: 'ctaText',
                  type: 'text',
                  required: true,
                  defaultValue: 'Start free trial',
                },
                {
                  name: 'ctaHref',
                  type: 'text',
                  required: true,
                  defaultValue: '/get-started',
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    description:
                      'Recommended: 900\u00D7600px (PNG or JPG). Feature screenshot. Falls back to placeholder if empty.',
                  },
                },
              ],
            },
          ],
        },

        // ── Tab 5: Comparison ──
        {
          label: 'v1 · Comparison',
          fields: [
            {
              name: 'comparisonLabel',
              type: 'text',
              defaultValue: 'WHY REVNATOR',
            },
            {
              name: 'comparisonHeading',
              type: 'text',
              required: true,
              admin: {
                description:
                  "e.g., 'Not just another CRM. A sales-first contact system.'",
              },
            },
            {
              name: 'comparisonCards',
              type: 'array',
              minRows: 3,
              maxRows: 3,
              admin: { initCollapsed: true },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  required: true,
                },
              ],
            },
            {
              name: 'comparisonStats',
              type: 'array',
              minRows: 3,
              maxRows: 3,
              admin: { initCollapsed: true },
              fields: [
                {
                  name: 'number',
                  type: 'text',
                  required: true,
                  admin: {
                    description: 'e.g., "50K+", "30 sec", "100%"',
                  },
                },
                {
                  name: 'label',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },

        // ── Tab 6: Related Modules ──
        {
          label: 'v1 · Related',
          fields: [
            {
              name: 'relatedModules',
              type: 'array',
              minRows: 2,
              maxRows: 4,
              admin: { initCollapsed: true },
              fields: [
                {
                  name: 'module',
                  type: 'relationship',
                  relationTo: 'modules',
                  admin: {
                    description:
                      'Pick another module to cross-link from this page',
                  },
                },
              ],
            },
          ],
        },

        // ── Tab 7: Final CTA ──
        {
          label: 'v1 · Closing',
          fields: [
            {
              name: 'ctaHeading',
              type: 'text',
              required: true,
              admin: {
                description: "e.g., 'Start managing your contacts today'",
              },
            },
            {
              name: 'ctaSubheading',
              type: 'textarea',
              required: true,
            },
            {
              name: 'ctaPrimaryText',
              type: 'text',
              defaultValue: 'Start free trial',
            },
            {
              name: 'ctaPrimaryHref',
              type: 'text',
              defaultValue: '/get-started',
            },
            {
              name: 'ctaSecondaryText',
              type: 'text',
              defaultValue: 'Book a demo',
            },
            {
              name: 'ctaSecondaryHref',
              type: 'text',
              defaultValue: '/demo',
            },
          ],
        },

        // ── Tab 8: SEO ──
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
          ],
        },
      ],
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'URL slug. Auto-generated from name. Edit if needed.',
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
  ],
  hooks: {
    afterChange: [revalidateModule],
    afterDelete: [revalidateModuleDelete],
  },
}
