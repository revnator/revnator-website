import type { IconName } from '@/design-system/icons'

// Navigation and footer content for the v2 site shell.
//
// TEMPORARY: phase 2 moves this into the Header and Footer globals, so editors
// change it in Payload. The types below are the shape those globals will
// return, and the header and footer components only read these props.
//
// Naming: Capability (6) > Module (12) > Feature (bullets on a module page).

export type NavLink = { label: string; href: string; text?: string; icon?: IconName }
export type NavGroup = { title: string; links: NavLink[] }
export type NavItem =
  | { label: string; href: string }
  | {
      label: string
      menu: NavGroup[]
      feature?: { eyebrow: string; title: string; href: string }
      overview?: { label: string; href: string }
    }
export type FooterColumn = { title: string; links: { label: string; href: string }[] }
export type ShellActions = {
  /** The quieter header action. */
  secondary: { label: string; href: string }
  primary: { label: string; href: string }
}
export type ShellBrand = { tagline: string; email: string; copyright: string }

// Revnator is in early access: the one primary action everywhere is the beta
// sign-up. There is no public app login yet, so the site does not link to one.
export const links = {
  beta: '/get-started',
  demo: '/contact?intent=demo',
}

export const actions: ShellActions = {
  secondary: { label: 'Book a demo', href: links.demo },
  primary: { label: 'Sign up for beta', href: links.beta },
}

export const brand: ShellBrand = {
  tagline: 'The revenue accelerator platform for lean teams',
  email: 'sales@revnator.com',
  copyright: 'Revnator. All rights reserved.',
}

export const capabilities: { slug: string; name: string; icon: IconName; summary: string }[] = [
  { slug: 'data', name: 'Data', icon: 'database', summary: 'One record for every contact, account, form fill and conversation.' },
  { slug: 'operations', name: 'Operations', icon: 'workflow', summary: 'Sequences, follow-ups, pricing, proposals and scheduling from the same record.' },
  { slug: 'analytics', name: 'Analytics', icon: 'chart-columns', summary: 'Dashboards, forecasting and risk, live from pipeline data.' },
  { slug: 'intelligence', name: 'Intelligence', icon: 'ai', summary: 'Reads the whole platform, names the next step and runs approved actions within your rules.' },
  { slug: 'integration', name: 'Integration', icon: 'api', summary: 'Data in and out, two-way sync and your choice of models.' },
  { slug: 'whiteboard', name: 'Whiteboard', icon: 'component', summary: 'Build, customise and extend the platform with standard building blocks.' },
]

const teams: NavLink[] = [
  { label: 'Marketing', href: '/solutions/marketing', icon: 'megaphone', text: 'See which campaigns turn into revenue, not just leads.' },
  { label: 'Sales', href: '/solutions/sales', icon: 'deal', text: 'Spend the day with buyers. The follow-ups run themselves.' },
  { label: 'Operations', href: '/solutions/operations', icon: 'workflow', text: 'Set the rules once. Revnator runs them on every deal.' },
  { label: 'Leadership', href: '/solutions/leadership', icon: 'leaderboard', text: 'One live view of revenue, and what to do about it.' },
]

const useCases: NavLink[] = [
  { label: 'CRM', href: '/use-cases/crm', icon: 'contacts' },
  { label: 'Lead generation', href: '/use-cases/lead-generation', icon: 'forms' },
  { label: 'Prospecting and accounts', href: '/use-cases/prospect-and-manage', icon: 'accounts' },
  { label: 'Forecasting', href: '/use-cases/forecast-and-plan', icon: 'forecast' },
  { label: 'Revenue operations', href: '/use-cases/sales-operations', icon: 'workflow' },
]

// Resource types with published items. Customer stories are all drafts, so
// they stay out of the menu until one is published.
const resourceTypes = {
  ebooks: { label: 'Ebooks', icon: 'book-open', text: 'Long-form guides to one part of the revenue process, from first email to forecast.' },
  whitepapers: { label: 'Reports', icon: 'chart-columns', text: 'Research on how revenue teams buy, use and get value from their tools.' },
  templates: { label: 'Templates', icon: 'forms', text: 'Scripts and sequences to copy, adapt and use today.' },
  webinars: { label: 'Webinars', icon: 'play', text: 'Recorded sessions with the Revnator team, 45 minutes each.' },
} as const satisfies Record<string, { label: string; icon: IconName; text: string }>

const typeLink = (t: keyof typeof resourceTypes): NavLink => ({
  ...resourceTypes[t],
  href: `/resources/${t}`,
})

export const nav: NavItem[] = [
  {
    label: 'Platform',
    menu: [
      {
        title: 'Capabilities',
        links: capabilities.map((c) => ({ label: c.name, href: `/platform/${c.slug}`, text: c.summary, icon: c.icon })),
      },
    ],
    feature: { eyebrow: 'Overview', title: 'How the platform fits together', href: '/platform' },
    overview: { label: 'Why Revnator', href: '/why-revnator' },
  },
  {
    label: 'Solutions',
    menu: [
      { title: 'By team', links: teams },
      { title: 'By use case', links: [...useCases, { label: 'Agencies', href: '/for/agencies', icon: 'office' }] },
    ],
    feature: { eyebrow: 'Example', title: 'From form fill to booked meeting, with no manual steps', href: '/platform#flow' },
    overview: { label: 'All solutions', href: '/solutions' },
  },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Resources',
    menu: [
      // The blog has its own item in the bar, so this menu holds the library only.
      {
        title: 'Learn',
        links: [typeLink('ebooks'), typeLink('whitepapers'), typeLink('templates'), typeLink('webinars')],
      },
      {
        title: 'Help',
        links: [
          { label: 'Documentation', href: '/docs', text: 'Set-up guides for every module.', icon: 'book-open' },
          { label: 'API reference', href: '/docs/api/authentication', text: 'Endpoints, keys, limits and the MCP server.', icon: 'api' },
          { label: 'Support', href: '/support', text: 'Email the team, report a bug or ask for a feature.', icon: 'support' },
        ],
      },
    ],
    feature: { eyebrow: 'Ebook', title: 'The 2026 cold email playbook', href: '/resources/ebooks/cold-email-playbook' },
    overview: { label: 'All resources', href: '/resources' },
  },
  { label: 'Blog', href: '/blog' },
  {
    label: 'Company',
    menu: [
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about', text: 'Why we started Revnator, and where it is going.', icon: 'office' },
          { label: 'Why Revnator', href: '/why-revnator', text: 'One platform in place of the whole stack.', icon: 'accelerate' },
          { label: 'Newsroom', href: '/news', text: 'Announcements, press contact and brand assets.', icon: 'megaphone' },
          { label: 'Contact', href: '/contact', text: 'Book a walkthrough or ask a question.', icon: 'mail' },
        ],
      },
    ],
    feature: { eyebrow: 'Our story', title: 'Why we started Revnator', href: '/about#story' },
  },
]

export const footer: FooterColumn[] = [
  {
    title: 'Platform',
    links: [
      { label: 'Overview', href: '/platform' },
      ...capabilities.map((c) => ({ label: c.name, href: `/platform/${c.slug}` })),
      { label: 'Why Revnator', href: '/why-revnator' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      ...teams.map(({ label, href }) => ({ label, href })),
      ...useCases.map(({ label, href }) => ({ label, href })),
      { label: 'Agencies', href: '/for/agencies' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'All resources', href: '/resources' },
      ...(Object.keys(resourceTypes) as (keyof typeof resourceTypes)[]).map((t) => ({
        label: resourceTypes[t].label,
        href: `/resources/${t}`,
      })),
      { label: 'Documentation', href: '/docs' },
      { label: 'Support', href: '/support' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Pricing', href: '/pricing' },
      // The blog has its own header item, so it sits beside the newsroom here.
      { label: 'Blog', href: '/blog' },
      { label: 'Newsroom', href: '/news' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Trust',
    links: [
      // CONFIRM: design.revnator.com is the planned design-system subdomain.
      { label: 'Design system', href: 'https://design.revnator.com' },
      { label: 'Legal', href: '/legal' },
      { label: 'Security', href: '/legal/security' },
      { label: 'Privacy', href: '/legal/privacy-policy' },
      { label: 'Terms', href: '/legal/terms-of-service' },
      { label: 'Cookies', href: '/legal/cookie-policy' },
    ],
  },
]
