import type { Field, Tab } from 'payload'

import { PAGE_TEXT, type PageTextKind, type TextDef } from '@/lib/v2/pageText'

const field = (name: string, def: TextDef): Field => {
  const admin = {
    ...(def.text ? { placeholder: def.text } : {}),
    ...(def.note ? { description: def.note } : {}),
  }
  return def.long
    ? { name, type: 'textarea', label: def.label, admin: { ...admin, rows: 2 } }
    : { name, type: 'text', label: def.label, admin }
}

/**
 * The "Headings" tab: optional headings, labels and closing text for one
 * page type. Every field is optional; an empty field shows its placeholder
 * wording, which comes from src/lib/v2/pageText.ts.
 */
export const pageTextTab = (
  kind: PageTextKind,
  opts: { label?: string; name?: string; description?: string } = {},
): Tab => ({
  label: opts.label ?? 'Headings',
  description:
    opts.description ??
    'Headings, labels and closing text on this page. Leave a field empty to use the wording shown in grey.',
  fields: [
    {
      name: opts.name ?? 'pageText',
      type: 'group',
      label: false,
      fields: Object.entries(PAGE_TEXT[kind] as Record<string, TextDef>).map(([name, def]) => field(name, def)),
    },
  ],
})
