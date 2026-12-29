import type { SelectField } from 'payload'

import { icons, type IconName } from '@/design-system/icons'

/**
 * Icons from the v2 design system (src/design-system/icons.ts). New v2 fields
 * use these; the Lucide options in iconOptions.ts belong to v1 pages.
 */
const toLabel = (name: string) => name.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())

export const designIconOptions = (Object.keys(icons) as IconName[])
  .sort()
  .map((value) => ({ label: toLabel(value), value }))

type Options = {
  name?: string
  label?: string
  required?: boolean
  description?: string
  width?: string
}

export const designIcon = ({
  name = 'icon',
  label,
  required = false,
  description = 'Icon from the Revnator design system.',
  width,
}: Options = {}): SelectField => ({
  name,
  label,
  type: 'select',
  required,
  options: designIconOptions,
  admin: { description, width },
})
