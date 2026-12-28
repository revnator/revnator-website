// Headings and labels on the capability, module, solution and use case pages.
// Each collection has a "Headings" tab (group `pageText`). An empty field
// shows the wording below, so a blank field never leaves a gap on the page.
// Words in braces, such as {name}, are replaced with the page's values.

import { fill } from './siteText'

export type TextDef = {
  label: string
  /** The wording the page uses when the field is empty. Empty here means "use Site settings". */
  text: string
  note?: string
  long?: boolean
}

const NAME = '{name} becomes the name of this page.'
const TEAM = '{team} becomes the team name in lower case, such as "sales".'
const SITE_DEFAULT = 'Empty: the default closing text in Settings → Site settings → Closing.'

export const PAGE_TEXT = {
  capability: {
    moduleIndexOne: { label: 'Module list: label for one module', text: 'The module in {name}', note: NAME },
    moduleIndexMany: {
      label: 'Module list: label for several modules',
      text: '{count} modules in {name}',
      note: `{count} becomes the number of modules. ${NAME}`,
    },
    commonLabel: { label: 'Features shared by every module: label', text: 'Across every {name} module', note: NAME },
    exploreLabel: {
      label: 'Module link text',
      text: 'Explore {module}',
      note: '{module} becomes the module name.',
    },
    looseLabel: { label: 'Features without a module: heading', text: 'In {name}', note: NAME },
    outcomesTitle: { label: 'Outcomes heading', text: 'What your teams get' },
    othersLabel: { label: 'Other capabilities: label', text: 'The other capabilities, on the same records' },
    closingTitle: { label: 'Closing heading', text: 'Put {name} on one platform', note: NAME },
    closingLead: {
      label: 'Closing text',
      text: 'Sign up for the beta. We map your revenue process and set up your workspace with you.',
      long: true,
    },
  },
  module: {
    featuresTitle: { label: 'Sections heading', text: 'What {name} does', note: '{name} becomes the short name.' },
    compareTitle: { label: 'Comparison heading', text: 'How it compares' },
    compareLabel: {
      label: 'Comparison row label',
      text: 'Compared with {vs}',
      note: '{vs} becomes the "Compared with" value of each row.',
    },
    docsTitle: { label: 'Guides heading', text: 'Set it up' },
    docsLead: { label: 'Guides text', text: 'Step-by-step guides from the product documentation.', long: true },
    siblingsLabel: {
      label: 'Same capability: label',
      text: 'Also in {capability}',
      note: '{capability} becomes the capability name.',
    },
    othersLabel: { label: 'Other capabilities: label', text: 'Other capabilities' },
    closingTitle: { label: 'Closing heading', text: 'See {name} with your own records', note: '{name} becomes the short name.' },
    closingLead: {
      label: 'Closing text',
      text: 'Sign up and we set up your workspace with you, with your data already in it.',
      long: true,
    },
  },
  solution: {
    eyebrow: { label: 'Label above the title', text: 'For {team}', note: TEAM },
    bringsLabel: { label: 'Hero diagram: label', text: 'What {team} brings in', note: TEAM },
    recordLabel: { label: 'Hero diagram: record', text: 'One shared record' },
    seenBy: {
      label: 'Hero diagram: who sees it',
      text: 'Seen by {teams}',
      note: '{teams} becomes the other teams, such as "marketing, operations".',
    },
    seenByAll: { label: 'Hero diagram: who sees it, when there are no other teams', text: 'Seen by every team' },
    jobsTitle: { label: 'Jobs heading', text: 'How {team} works in Revnator', note: TEAM },
    runsOn: { label: 'Capability links: label', text: 'Runs on' },
    changesTitle: { label: 'Before and after heading', text: 'What changes for {team}', note: TEAM },
    beforeLabel: { label: 'Before column', text: 'Without Revnator' },
    afterLabel: { label: 'After column', text: 'With Revnator' },
    othersLabel: { label: 'Other teams: label', text: 'The teams you work with use it too' },
    closingTitle: { label: 'Closing heading', text: 'Put {team} on the same revenue platform', note: TEAM },
    closingLead: { label: 'Closing text', text: '', note: SITE_DEFAULT, long: true },
  },
  // The problems heading and closing heading of a use case are the existing
  // "Problems heading" and "Closing heading" fields on its Page tab.
  useCase: {
    heroLinkLabel: { label: 'Second hero button: label', text: 'See the platform' },
    heroLinkHref: { label: 'Second hero button: link', text: '/platform' },
    modulesTitle: { label: 'Modules heading', text: 'The modules behind it' },
    allLabel: { label: 'All use cases link', text: 'All use cases' },
    closingLead: { label: 'Closing text', text: '', note: SITE_DEFAULT, long: true },
  },
} satisfies Record<string, Record<string, TextDef>>

export type PageTextKind = keyof typeof PAGE_TEXT
export type PageText<K extends PageTextKind> = Record<keyof (typeof PAGE_TEXT)[K], string>

/**
 * The page's text: what the editor saved, or the default, with `values`
 * put in place. Braces with no value stay, so the caller can fill per-item
 * values such as {count} or {vs} afterwards with `fill`.
 */
export function pageText<K extends PageTextKind>(kind: K, saved: unknown, values: Record<string, string>): PageText<K> {
  const defs: Record<string, TextDef> = PAGE_TEXT[kind]
  const stored = saved && typeof saved === 'object' ? (saved as Record<string, unknown>) : {}
  const out: Record<string, string> = {}
  for (const [key, def] of Object.entries(defs)) {
    const value = stored[key]
    const text = typeof value === 'string' && value.trim() ? value.trim() : def.text
    out[key] = fill(text, values)
  }
  return out as PageText<K>
}

export { fill }
