// The words for each resource type, used by the menu, the resource tabs,
// cards, covers, the download form and the type pages' SEO. Editors change
// them in Resources → Resources page → Types. An empty field shows the
// wording below. The type value itself is the URL segment, so it stays in
// the collection config. Icons are part of the design and stay in code.

import type { IconName } from '@/design-system/icons'
import type { ResourceType } from '@/collections/Resources'

import type { TextDef } from './pageText'

/** formType accepted by /api/submit-form. */
export type ResourceFormType = 'ebook' | 'whitepaper' | 'template' | 'webinar'

export type ResourceTypeText = {
  label: string
  singular: string
  lead: string
  action: string
  formTitle: string
  submit: string
  seoTitle: string
  seoDescription: string
}

export type ResourceTypeInfo = ResourceTypeText & { icon: IconName; formType?: ResourceFormType }

/** Field group name in the Resources page global, per type ("case-studies" can't be a column name). */
export const TYPE_FIELD: Record<ResourceType, string> = {
  ebooks: 'ebooks',
  whitepapers: 'whitepapers',
  templates: 'templates',
  webinars: 'webinars',
  'case-studies': 'caseStudies',
}

type Fixed = { icon: IconName; formType?: ResourceFormType; text: Omit<ResourceTypeText, 'seoTitle' | 'seoDescription'> }

export const RESOURCE_TYPE_DEFAULTS: Record<ResourceType, Fixed> = {
  ebooks: {
    icon: 'book-open',
    formType: 'ebook',
    text: {
      label: 'Ebooks',
      singular: 'Ebook',
      lead: 'Long-form guides to one part of the revenue process, from first email to forecast.',
      action: 'Download free',
      formTitle: 'Get your free copy',
      submit: 'Get the ebook',
    },
  },
  whitepapers: {
    icon: 'chart-columns',
    formType: 'whitepaper',
    text: {
      label: 'Reports',
      singular: 'Report',
      lead: 'Research on how revenue teams buy, use and get value from their tools.',
      action: 'Download the report',
      formTitle: 'Download the full report',
      submit: 'Get the report',
    },
  },
  templates: {
    icon: 'forms',
    formType: 'template',
    text: {
      label: 'Templates',
      singular: 'Template',
      lead: 'Scripts and sequences to copy, adapt and use today.',
      action: 'Get the template',
      formTitle: 'Get this template free',
      submit: 'Get the template',
    },
  },
  webinars: {
    icon: 'play',
    formType: 'webinar',
    text: {
      label: 'Webinars',
      singular: 'Webinar',
      lead: 'Recorded sessions with the Revnator team.',
      action: 'Watch the recording',
      formTitle: 'Watch the recording',
      submit: 'Get the recording',
    },
  },
  'case-studies': {
    icon: 'trend-up',
    text: {
      label: 'Customer stories',
      singular: 'Customer story',
      lead: 'How revenue teams run on Revnator, in their own words.',
      action: 'Read the story',
      formTitle: '',
      submit: '',
    },
  },
}

/** The hub's heading and intro (Resources page → Hero) when the fields are empty. */
export const HUB_DEFAULTS = {
  heading: 'Guides, reports and templates for revenue teams',
  subheading: 'Free material from the Revnator team on outreach, pipeline, forecasting and AI.',
  seoTitle: 'Resources',
}

/** The admin fields for one type, with that type's default wording as placeholders. */
export function typeFieldDefs(type: ResourceType): Record<keyof ResourceTypeText, TextDef> {
  const d = RESOURCE_TYPE_DEFAULTS[type]
  const t = d.text
  const defs: Record<keyof ResourceTypeText, TextDef> = {
    label: {
      label: 'Name (plural)',
      text: t.label,
      note: 'The menu, the resource tabs, the breadcrumb and the title of this type’s page.',
    },
    singular: { label: 'Name (one item)', text: t.singular, note: 'The label on cards, covers and item pages.' },
    lead: {
      label: 'Description',
      text: t.lead,
      note: 'The intro on this type’s page and the line under it in the menu.',
      long: true,
    },
    action: { label: 'Card link text', text: t.action },
    formTitle: { label: 'Download form: heading', text: t.formTitle },
    submit: { label: 'Download form: button', text: t.submit },
    seoTitle: {
      label: 'Type page: SEO title',
      text: `${t.label} | Resources`,
      note: 'Empty: the name, then "| Resources". "| Revnator" is added after it.',
    },
    seoDescription: { label: 'Type page: SEO description', text: t.lead, note: 'Empty: the description.', long: true },
  }
  if (!d.formType) {
    // Customer stories are read on the page, with no download form.
    delete (defs as Partial<typeof defs>).formTitle
    delete (defs as Partial<typeof defs>).submit
  }
  return defs
}

/** One type's words: what the editor saved, or the default. */
export function resolveTypeText(type: ResourceType, saved: unknown): ResourceTypeInfo {
  const d = RESOURCE_TYPE_DEFAULTS[type]
  const stored = saved && typeof saved === 'object' ? (saved as Record<string, unknown>) : {}
  const pick = (key: keyof ResourceTypeText, fallback: string) => {
    const v = stored[key]
    return typeof v === 'string' && v.trim() ? v.trim() : fallback
  }
  const label = pick('label', d.text.label)
  const lead = pick('lead', d.text.lead)
  return {
    icon: d.icon,
    formType: d.formType,
    label,
    singular: pick('singular', d.text.singular),
    lead,
    action: pick('action', d.text.action),
    formTitle: d.formType ? pick('formTitle', d.text.formTitle) : '',
    submit: d.formType ? pick('submit', d.text.submit) : '',
    // A renamed type gets a matching title without a second edit.
    seoTitle: pick('seoTitle', `${label} | Resources`),
    seoDescription: pick('seoDescription', lead),
  }
}
