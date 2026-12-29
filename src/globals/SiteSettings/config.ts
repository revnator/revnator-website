import type { GlobalConfig } from 'payload'

import { revalidateSiteSettings } from './hooks/revalidateSiteSettings'
import { closingTab, diagramsTab, errorPagesTab, formsTab } from './textFields'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Settings',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Branding',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              defaultValue: 'Revnator',
              admin: {
                description:
                  'Not used on the site. The brand name in page titles, share previews and the search-engine profile is fixed in code (src/lib/v2/brand.ts), so a typo here cannot reach every page.',
              },
            },
            {
              name: 'tagline',
              type: 'text',
              defaultValue: 'The revenue accelerator platform for lean teams',
            },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Recommended: 480\u00D7160px (PNG, transparent background). Will be auto-resized to fit header.',
              },
            },
            {
              name: 'logoDark',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Recommended: 480\u00D7160px (PNG, transparent background, white/light version for dark backgrounds).',
              },
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Recommended: 512\u00D7512px (PNG, square). Used in browser tabs and bookmarks.',
              },
            },
          ],
        },
        {
          label: 'SEO Defaults',
          fields: [
            {
              name: 'defaultMetaTitle',
              type: 'text',
              defaultValue: 'Revnator: the revenue accelerator platform for lean teams',
              admin: {
                description: 'Fallback meta title when pages don\'t specify one (max 60 chars)',
              },
            },
            {
              name: 'defaultMetaDescription',
              type: 'textarea',
              defaultValue: 'Revnator is the revenue operating system for lean teams: data, outreach, pipeline and reports on one platform, with intelligence across it. Now in early access.',
              admin: {
                description: 'Fallback meta description (max 160 chars)',
              },
            },
            {
              name: 'defaultOgImage',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Recommended: 1200\u00D7630px (PNG or JPG). Used as default Open Graph share image.',
              },
            },
            {
              name: 'titleSuffix',
              type: 'text',
              defaultValue: '| Revnator',
              admin: {
                description: 'Appended to page titles, e.g. "Pricing | Revnator"',
              },
            },
          ],
        },
        closingTab,
        formsTab,
        errorPagesTab,
        diagramsTab,
        {
          label: 'Social',
          description:
            'Not shown on the site. The footer social links and the search-engine profile links come from Settings → Footer → Social links.',
          fields: [
            {
              name: 'socialLinks',
              type: 'group',
              fields: [
                {
                  name: 'linkedin',
                  type: 'text',
                },
                {
                  name: 'twitter',
                  type: 'text',
                  admin: {
                    description: 'Full URL, e.g. https://x.com/revnator',
                  },
                },
                {
                  name: 'youtube',
                  type: 'text',
                },
                {
                  name: 'github',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          label: 'Analytics',
          fields: [
            {
              name: 'plausibleDomain',
              type: 'text',
              admin: {
                description: 'Domain configured in Plausible (e.g. revnator.com)',
              },
            },
            {
              name: 'plausibleSrc',
              type: 'text',
              admin: {
                description: 'Plausible script source URL (leave blank for default cloud)',
              },
            },
            {
              name: 'googleAnalyticsId',
              type: 'text',
              admin: {
                description:
                  'Google Analytics 4 Measurement ID (e.g., G-XXXXXXXXXX). Leave blank to disable — no GA script will load.',
              },
            },
          ],
        },
        {
          label: 'Contact Info',
          fields: [
            {
              name: 'contactEmail',
              type: 'email',
            },
            {
              name: 'supportEmail',
              type: 'email',
            },
            {
              name: 'address',
              type: 'textarea',
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateSiteSettings],
  },
}
