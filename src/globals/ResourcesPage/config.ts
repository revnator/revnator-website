import type { Field, GlobalConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
} from '@payloadcms/plugin-seo/fields'

import { resourceTypeOptions } from '@/collections/Resources'
import { pageTextTab } from '@/fields/pageText'
import type { TextDef } from '@/lib/v2/pageText'
import { HUB_DEFAULTS, RESOURCE_TYPE_DEFAULTS, TYPE_FIELD, typeFieldDefs } from '@/lib/v2/resourceTypes'

import { revalidateResourcesPage } from './hooks/revalidateResourcesPage'

const textField = (name: string, def: TextDef): Field => {
  const admin = {
    ...(def.text ? { placeholder: def.text } : {}),
    ...(def.note ? { description: def.note } : {}),
  }
  return def.long
    ? { name, type: 'textarea', label: def.label, admin: { ...admin, rows: 2 } }
    : { name, type: 'text', label: def.label, admin }
}

/** One collapsible group per resource type, with that type's wording as placeholders. */
const typeGroups: Field[] = resourceTypeOptions.map((o) => ({
  name: TYPE_FIELD[o.value],
  type: 'group',
  label: RESOURCE_TYPE_DEFAULTS[o.value].text.label,
  admin: { description: `/resources/${o.value}` },
  fields: Object.entries(typeFieldDefs(o.value)).map(([name, def]) => textField(name, def)),
}))

/**
 * Resources → Resources page: the hub at /resources, the words for each
 * resource type (menu, tabs, cards, download forms, type page SEO), and the
 * labels on item pages. Every field is optional.
 */
export const ResourcesPage: GlobalConfig = {
  slug: 'resources-page',
  label: 'Resources page',
  admin: {
    group: 'Resources',
    description:
      'The resources hub, the name and description of each resource type, and the labels on resource pages. Leave a field empty to use the wording shown in grey.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          description: 'The title and intro on /resources.',
          fields: [
            { name: 'heading', type: 'text', admin: { placeholder: HUB_DEFAULTS.heading } },
            { name: 'subheading', type: 'textarea', admin: { placeholder: HUB_DEFAULTS.subheading, rows: 2 } },
          ],
        },
        {
          label: 'Types',
          description:
            'The words for each resource type. They appear in the menu, the type tabs, cards, covers, download forms and the type pages. The address of each type page stays the same.',
          fields: [{ name: 'types', type: 'group', label: false, fields: typeGroups }],
        },
        pageTextTab('resources', {
          label: 'Text',
          name: 'text',
          description: 'Labels on the hub, type pages and resource pages. Leave a field empty to use the wording shown in grey.',
        }),
        {
          name: 'meta',
          label: 'SEO',
          description: 'For /resources. Each type page has its own SEO fields on the Types tab.',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: false }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateResourcesPage],
  },
}
