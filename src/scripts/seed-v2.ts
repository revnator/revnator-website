/**
 * Loads the v2 prototype content (src/seed/v2) into Payload.
 *
 *   npm run seed:v2
 *
 * Creates or updates, matched by slug: capabilities, solutions, resources,
 * the v2 fields on modules and use cases, the Header and Footer globals, and
 * the marketing pages. Running it twice gives the same result.
 *
 * Safety: it only runs against a personal database branch, which is where
 * PAYLOAD_DB_PUSH=true is set. Content for dev, qual and production goes
 * through a reviewed migration instead.
 */
import config from '@payload-config'
import { getPayload, type CollectionSlug, type Payload } from 'payload'

import type { Footer, Header, Page } from '@/payload-types'
import type { IconName } from '@/design-system/icons'

import { comparisonRows, flow, howItWorks, roadmap, story, beliefs, principles, milestones, founder } from '../seed/v2/company'
import { agencies, supportFaq, why } from '../seed/v2/legacy'
import { modules as v2Capabilities } from '../seed/v2/modules'
import { comparison, plans, pricingFaq, annualDiscount } from '../seed/v2/pricing'
import { teams } from '../seed/v2/teams'
import featuresRaw from '../seed/v2/features.json'
import resourcesRaw from '../seed/v2/resources.json'
import useCasesRaw from '../seed/v2/usecases.json'

if (process.env.PAYLOAD_DB_PUSH !== 'true' && !process.argv.includes('--allow-shared')) {
  console.error(
    'seed:v2 only runs against a personal database branch (PAYLOAD_DB_PUSH=true in .env.local).\n' +
      'Pass --allow-shared to override. Never run it against qual or production.',
  )
  process.exit(1)
}

const ctx = { disableRevalidate: true }

/** v2 feature slugs that differ from the module slugs already in the database. */
const MODULE_SLUG: Record<string, string> = { 'apps-and-api': 'integrations' }
const moduleSlug = (s: string) => MODULE_SLUG[s] ?? s

/** Short names for menus and cards (Capability > Module > Feature). */
const SHORT_NAME: Record<string, string> = {
  contacts: 'Contacts',
  accounts: 'Accounts',
  forms: 'Forms',
  outreach: 'Sequences',
  'sales-ops': 'Tasks',
  calendar: 'Calendar',
  chat: 'Chat',
  'social-media': 'Social',
  pipeline: 'Pipeline',
  reports: 'Reports',
  'ai-sdr': 'AI SDR',
  integrations: 'Integrations & API',
}

const APP = 'https://app.revnator.com'
const DEMO = '/contact?intent=demo'
const START = `${APP}/signup`
const EMAIL = {
  sales: 'sales@revnator.com',
  support: 'support@revnator.com',
  partnerships: 'hello@revnator.com',
  bugs: 'bugs@revnator.com',
  feedback: 'feedback@revnator.com',
  press: 'press@revnator.com',
}

type Feature = {
  slug: string
  module: string
  name: string
  icon: IconName
  title: string
  lead: string
  highlights: string[]
  sections: { eyebrow: string; title: string; text: string; points: string[] }[]
  compare: { vs: string; text: string }[]
  facts: { value: string; label: string }[]
  docs: string[]
}
type UseCase = {
  slug: string
  name: string
  icon: IconName
  title: string
  lead: string
  problemsTitle: string
  problems: { title: string; text: string }[]
  sections: { eyebrow: string; title: string; text: string; points: string[] }[]
  features: string[]
  closing: string
}
const features = featuresRaw as Feature[]
const useCases = useCasesRaw as UseCase[]
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const resources = resourcesRaw as any[]

const list = (items: readonly string[] = []) => items.map((text) => ({ text }))
const rows = (items: Feature['sections'] = []) =>
  items.map((s) => ({ eyebrow: s.eyebrow, title: s.title, text: s.text, points: list(s.points) }))

/** Create or update one document, matched by slug. Returns its id. */
async function upsert(
  payload: Payload,
  collection: CollectionSlug,
  slug: string,
  data: Record<string, unknown>,
  extra: { draft?: boolean } = {},
): Promise<number> {
  const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  const doc = found.docs[0] as { id: number } | undefined
  // The Local API types data per collection; this helper is shared, so it is loosened here.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const args = { collection, data: { ...data, slug } as any, context: ctx, depth: 0, ...extra }
  const saved = doc
    ? await payload.update({ ...args, id: doc.id })
    : await payload.create(args)
  return (saved as { id: number }).id
}

async function idsBySlug(payload: Payload, collection: CollectionSlug) {
  const res = await payload.find({ collection, limit: 200, depth: 0, pagination: false })
  return new Map((res.docs as { id: number; slug?: string | null }[]).map((d) => [d.slug ?? '', d.id]))
}

// ── Collections ─────────────────────────────────────────────────────────

async function seedCollections(payload: Payload) {
  const moduleIds = await idsBySlug(payload, 'modules')
  const docIds = await idsBySlug(payload, 'doc-sections')
  const moduleId = (s?: string) => (s ? moduleIds.get(moduleSlug(s)) : undefined)

  // Capabilities first (without teams), so solutions can point at them.
  const capIds = new Map<string, number>()
  for (const [i, c] of v2Capabilities.entries()) {
    const id = await upsert(payload, 'capabilities', c.slug, {
      name: c.short,
      icon: c.icon,
      summary: c.summary,
      lead: c.lead,
      status: c.status ?? 'live',
      features: c.features.map((f) => ({ name: f.name, icon: f.icon, text: f.text, module: moduleId(f.legacy) })),
      outcomes: list(c.outcomes),
      order: i + 1,
      isPublished: true,
    })
    capIds.set(c.slug, id)
  }
  console.log(`capabilities: ${capIds.size}`)

  const teamIds = new Map<string, number>()
  for (const [i, t] of teams.entries()) {
    const id = await upsert(payload, 'solutions', t.slug, {
      name: t.name,
      icon: t.icon,
      role: t.role,
      gets: t.gets,
      lead: t.lead,
      brings: list(t.brings),
      problems: t.problems,
      jobs: t.jobs.map((j) => ({ name: j.name, text: j.text, capability: capIds.get(j.module) })),
      order: i + 1,
      isPublished: true,
    })
    teamIds.set(t.slug, id)
  }
  console.log(`solutions: ${teamIds.size}`)

  for (const c of v2Capabilities) {
    await payload.update({
      collection: 'capabilities',
      id: capIds.get(c.slug)!,
      data: { teams: c.teams.map((t) => teamIds.get(t)!).filter(Boolean) },
      context: ctx,
    })
  }

  let updated = 0
  for (const [i, f] of features.entries()) {
    const id = moduleIds.get(moduleSlug(f.slug))
    if (!id) {
      console.warn(`modules: no module with slug "${moduleSlug(f.slug)}", skipped`)
      continue
    }
    await payload.update({
      collection: 'modules',
      id,
      context: ctx,
      data: {
        name: f.name,
        capability: capIds.get(f.module),
        shortName: SHORT_NAME[moduleSlug(f.slug)] ?? f.name,
        designIcon: f.icon,
        pageTitle: f.title,
        lead: f.lead,
        highlights: list(f.highlights),
        sections: rows(f.sections),
        compare: f.compare,
        facts: f.facts,
        docSections: f.docs.map((d) => docIds.get(d)!).filter(Boolean),
        order: i + 1,
      },
    })
    updated++
  }
  console.log(`modules updated: ${updated}`)

  const useCaseIds = await idsBySlug(payload, 'use-cases')
  for (const [i, u] of useCases.entries()) {
    const id = useCaseIds.get(u.slug)
    if (!id) {
      console.warn(`use cases: no use case with slug "${u.slug}", skipped`)
      continue
    }
    await payload.update({
      collection: 'use-cases',
      id,
      context: ctx,
      data: {
        designIcon: u.icon,
        shortName: u.name,
        pageTitle: u.title,
        lead: u.lead,
        problemsTitle: u.problemsTitle,
        problems: u.problems,
        sections: rows(u.sections),
        modules: u.features.map((s) => moduleId(s)!).filter(Boolean),
        closingTitle: u.closing,
        order: i + 1,
      },
    })
  }
  console.log(`use cases updated: ${useCases.length}`)

  for (const r of resources) {
    await upsert(payload, 'resources', r.slug, {
      title: r.title,
      type: r.type,
      featured: Boolean(r.featured),
      summary: r.summary,
      intro: r.intro,
      details: list(r.meta),
      inside: list(r.inside),
      findings: r.findings,
      contents: list(r.contents),
      bestFor: r.bestFor,
      preview: r.preview,
      hosts: r.hosts,
      customer: r.customer,
      stats: r.stats,
      storySections: r.sections?.map((s: { eyebrow?: string; title: string; text: string }) => ({ ...s, points: [] })),
      quote: r.quote,
      downloadUrl: r.file ?? undefined,
      // Customer stories are unverified drafts in v2, so they stay hidden.
      isPublished: !r.draft,
      publishedAt: new Date('2026-01-15').toISOString(),
    })
  }
  console.log(`resources: ${resources.length}`)

  return { capIds, teamIds, moduleIds: moduleId }
}

// ── Globals ─────────────────────────────────────────────────────────────

async function seedGlobals(payload: Payload) {
  const navItems: Header['navItems'] = [
    {
      label: 'Platform',
      groups: [{ title: 'Capabilities', source: 'capabilities', links: [] }],
      feature: { eyebrow: 'Overview', title: 'How the platform fits together', href: '/platform' },
      overview: { label: 'Why Revnator', href: '/why-revnator' },
    },
    {
      label: 'Solutions',
      groups: [
        { title: 'By team', source: 'solutions', links: [] },
        {
          title: 'By use case',
          source: 'useCases',
          links: [{ label: 'Agencies', href: '/for/agencies', icon: 'office' }],
        },
      ],
      feature: {
        eyebrow: 'Example',
        title: 'From form fill to booked meeting, with no manual steps',
        href: '/platform#flow',
      },
      overview: { label: 'All solutions', href: '/solutions' },
    },
    { label: 'Pricing', href: '/pricing' },
    {
      label: 'Resources',
      groups: [
        {
          title: 'Learn',
          source: 'manual',
          links: [
            { label: 'Blog', href: '/blog', icon: 'file-text', text: 'Practical guides on sales, outreach, pipeline and AI.' },
            { label: 'Webinars', href: '/resources/webinars', icon: 'play', text: 'Recorded sessions with the Revnator team, 45 minutes each.' },
          ],
        },
        {
          title: 'Download',
          source: 'manual',
          links: [
            { label: 'Ebooks', href: '/resources/ebooks', icon: 'book-open', text: 'Long-form guides to one part of the revenue process, from first email to forecast.' },
            { label: 'Reports', href: '/resources/whitepapers', icon: 'chart-columns', text: 'Research on how revenue teams buy, use and get value from their tools.' },
            { label: 'Templates', href: '/resources/templates', icon: 'forms', text: 'Scripts and sequences to copy, adapt and use today.' },
          ],
        },
        {
          title: 'Help',
          source: 'manual',
          links: [
            { label: 'Documentation', href: '/docs', icon: 'book-open', text: 'Set-up guides for every module.' },
            { label: 'API reference', href: '/docs/api/authentication', icon: 'api', text: 'Endpoints, keys, limits and the MCP server.' },
            { label: 'Support', href: '/support', icon: 'support', text: 'Email the team, report a bug or ask for a feature.' },
          ],
        },
      ],
      feature: { eyebrow: 'Ebook', title: 'The 2026 cold email playbook', href: '/resources/ebooks/cold-email-playbook' },
      overview: { label: 'All resources', href: '/resources' },
    },
    {
      label: 'Company',
      groups: [
        {
          title: 'Company',
          source: 'manual',
          links: [
            { label: 'About', href: '/about', icon: 'office', text: 'Why we started Revnator, and where it is going.' },
            { label: 'Why Revnator', href: '/why-revnator', icon: 'accelerate', text: 'One platform in place of the whole stack.' },
            { label: 'Newsroom', href: '/news', icon: 'megaphone', text: 'Announcements, press contact and brand assets.' },
            { label: 'Contact', href: '/contact', icon: 'mail', text: 'Book a demo or ask a question.' },
          ],
        },
      ],
      feature: { eyebrow: 'Our story', title: 'Why we started Revnator', href: '/about#story' },
    },
  ]

  await payload.updateGlobal({
    slug: 'header',
    context: ctx,
    data: {
      navItems,
      loginText: 'Log in',
      loginHref: `${APP}/login`,
      primaryCtaText: 'Book a demo',
      primaryCtaHref: DEMO,
    },
  })

  const columns: Footer['columns'] = [
    {
      title: 'Platform',
      source: 'capabilities',
      links: [
        { label: 'Overview', href: '/platform' },
        { label: 'Why Revnator', href: '/why-revnator' },
      ],
    },
    { title: 'Solutions', source: 'solutions', links: [{ label: 'Agencies', href: '/for/agencies' }] },
    {
      title: 'Resources',
      source: 'manual',
      links: [
        { label: 'All resources', href: '/resources' },
        { label: 'Blog', href: '/blog' },
        { label: 'Ebooks', href: '/resources/ebooks' },
        { label: 'Reports', href: '/resources/whitepapers' },
        { label: 'Templates', href: '/resources/templates' },
        { label: 'Webinars', href: '/resources/webinars' },
        { label: 'Documentation', href: '/docs' },
        { label: 'Support', href: '/support' },
      ],
    },
    {
      title: 'Company',
      source: 'manual',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Newsroom', href: '/news' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Trust',
      source: 'manual',
      links: [
        { label: 'Design system', href: 'https://design.revnator.com' },
        { label: 'Legal', href: '/legal' },
        { label: 'Security', href: '/legal/security' },
      ],
    },
  ]

  await payload.updateGlobal({
    slug: 'footer',
    context: ctx,
    data: {
      columns,
      description: 'The revenue accelerator platform for lean teams',
      contactEmail: EMAIL.sales,
      copyrightText: 'Revnator. All rights reserved.',
      bottomLinks: [
        { label: 'Privacy', href: '/legal/privacy-policy' },
        { label: 'Terms', href: '/legal/terms-of-service' },
        { label: 'Cookies', href: '/legal/cookie-policy' },
      ],
      socialLinks: [{ platform: 'twitter', href: 'https://x.com/revnator' }],
    },
  })
  await payload.updateGlobal({
    slug: 'resources-page',
    context: ctx,
    data: {
      heading: 'Guides, reports and templates for revenue teams',
      subheading: 'Free material from the Revnator team on outreach, pipeline, forecasting and AI.',
      meta: {
        title: 'Resources',
        description: 'Free ebooks, reports, templates and webinars from Revnator on outreach, pipeline, forecasting and AI.',
      },
    },
  })
  console.log('globals: header, footer, resources-page')
}

// ── Pages ───────────────────────────────────────────────────────────────

type Block = Page['layout'][number]
type Head = { eyebrow?: string; title?: string; lead?: string; layout?: 'stacked' | 'split'; link?: { label?: string; href?: string } }
type Bg = 'default' | 'sunken'

const head = (h: Head) => ({ layout: 'stacked' as const, ...h })
const set = (background: Bg = 'default', anchor?: string) => ({ background, anchor })
const btn = (label: string, href: string, style: 'primary' | 'outline' = 'primary') => ({ label, href, style })
const demoStart = [btn('Book a demo', DEMO), btn('Start free', START, 'outline')]

const hero = (eyebrow: string, title: string, lead: string, actions = demoStart): Block => ({
  blockType: 'pageHero',
  variant: 'section',
  eyebrow,
  title,
  lead,
  actions,
  showArt: true,
  settings: set(),
})

const closing = (title = 'See Revnator with your own data', lead = 'Three steps, at your pace. Nothing to install.'): Block => ({
  blockType: 'closing',
  eyebrow: 'Next step',
  title,
  lead,
  actions: demoStart,
  offer: list([
    'A 30-minute walkthrough of your current revenue process',
    'A two-week pilot with one team',
    'A results review with your leadership',
  ]),
  settings: set(),
})

const faq = (title: string, lead: string, items: readonly { q: string; a: string }[], bg: Bg = 'default'): Block => ({
  blockType: 'faq',
  head: head({ title, lead, layout: 'split' }),
  items: items.map((f) => ({ question: f.q, answer: f.a })),
  settings: set(bg),
})

const comparisonBlock = (h: Head, bg: Bg): Block => ({
  blockType: 'comparisonTable',
  head: head(h),
  beforeLabel: 'Separate tools',
  afterLabel: 'Revnator',
  rows: comparisonRows.map((r) => ({ area: r.area, before: r.before, after: r.after })),
  settings: set(bg),
})

const roadmapBlock = (h: Head, bg: Bg): Block => ({
  blockType: 'roadmap',
  head: head(h),
  stages: roadmap.map((r) => ({
    stage: r.stage,
    status: ({ Live: 'live', 'In beta': 'beta', Next: 'next', Planned: 'planned' } as const)[r.status as 'Live'],
    title: r.title,
    text: r.text,
    current: Boolean(r.current),
  })),
  settings: set(bg),
})

const flowBlock = (h: Head, bg: Bg, anchor?: string): Block => ({
  blockType: 'flow',
  head: head(h),
  steps: flow.map((s) => ({ title: s.title, text: s.text, icon: s.icon, who: s.who === 'Buyer' ? 'buyer' : 'automatic' })),
  settings: set(bg, anchor),
})

function pages(
  capIds: Map<string, number>,
  moduleId: (s?: string) => number | undefined,
): { slug: string; title: string; description: string; layout: Block[] }[] {
  const how = (display: 'animated' | 'numbered', h: Head, bg: Bg): Block => ({
    blockType: 'howItWorks',
    head: head(h),
    display,
    steps: howItWorks.map((s) => ({
      title: s.title,
      text: s.text,
      capabilities: s.modules.map((m) => capIds.get(m)!).filter(Boolean),
    })),
    settings: set(bg),
  })

  return [
    {
      slug: 'home',
      title: 'Home',
      description:
        'Revnator puts marketing, sales, operations and leadership on one revenue platform: shared data, operations and analytics, with intelligence that works alongside your people.',
      layout: [
        {
          blockType: 'pageHero',
          variant: 'cover',
          eyebrow: 'Revenue accelerator platform',
          title: 'One platform for the whole of revenue.',
          lead: 'Revnator brings your data, the work of marketing, sales, operations and leadership, and the intelligence that reads across all of it into one platform, so every team works from the same picture and revenue moves faster.',
          actions: [btn('Book a demo', DEMO), btn('Start free', START, 'outline')],
          note: 'Free for one user. Paid plans start with a 14-day trial, no card needed.',
          settings: set(),
        },
        {
          blockType: 'statement',
          head: head({ eyebrow: 'Why revenue', title: 'Revenue comes from two kinds of intelligence' }),
          statement: 'Revenue happens when people and machine intelligence work on the same problem.',
          text: 'People bring judgement and relationships. Machines bring memory and pattern-finding at scale. Revnator is the platform that brings the two together.',
          art: 'twoIntelligences',
          settings: set(),
        },
        how(
          'animated',
          {
            eyebrow: 'How it works',
            title: 'Connect, orchestrate, accelerate',
            lead: 'Bring your data in once. Revnator runs the work from it, then shows where revenue is at risk and what to do next.',
          },
          'sunken',
        ),
        {
          blockType: 'teamCards',
          head: head({
            eyebrow: 'Solutions',
            title: 'Built for the four teams that make revenue',
            lead: 'Each team brings what it knows. Each one gets back a clearer picture than it could build alone.',
            layout: 'split',
          }),
          settings: set(),
        },
        flowBlock(
          {
            eyebrow: 'Example',
            title: 'From form fill to booked meeting, with no manual steps',
            lead: 'Three of the five steps run on their own. The buyer does the other two.',
            layout: 'split',
          },
          'sunken',
        ),
        {
          blockType: 'capabilityTiles',
          head: head({
            eyebrow: 'Platform',
            title: 'Six capabilities on one data model',
            lead: 'Start with the capability you need most. Every module reads and writes the same record, so the next one adds to what you have.',
            layout: 'split',
          }),
          settings: set(),
        },
        comparisonBlock(
          {
            eyebrow: 'Why one platform',
            title: 'One platform in place of three to five tools',
            lead: 'When every tool keeps its own copy of the customer, every team works from a different version of the truth.',
            layout: 'split',
            link: { label: 'See the platform', href: '/platform' },
          },
          'sunken',
        ),
        roadmapBlock(
          {
            eyebrow: 'Intelligence',
            title: 'The path to autonomous revenue',
            lead: 'Agents take on more of the routine work at each stage. People set the rules and make the decisions throughout.',
            layout: 'split',
          },
          'default',
        ),
        closing(),
      ],
    },
    {
      slug: 'platform',
      title: 'Platform',
      description:
        'Six capabilities and twelve modules on one data model, with intelligence that reads across all of it.',
      layout: [
        hero(
          'Platform',
          'Data, operations and analytics in one place',
          'Revnator is one platform on one data model. Every module reads and writes the same record, and intelligence reads across all of them.',
          [btn('Book a demo', DEMO), btn('See pricing', '/pricing', 'outline')],
        ),
        {
          blockType: 'capabilityTiles',
          head: head({
            eyebrow: 'The platform',
            title: 'Six capabilities, twelve modules, one data model',
            lead: 'A shared data model and workflow engine sit under all six. Intelligence informs; autonomy acts, within the rules you set.',
          }),
          settings: set(),
        },
        {
          blockType: 'cards',
          style: 'icon',
          columns: '3',
          head: head({}),
          items: [
            { icon: 'layers', title: 'One unified platform', text: 'Shared data model and workflow engine.' },
            { icon: 'ai', title: 'Intelligence informs', text: 'Agents read across the whole platform and suggest the next action.' },
            { icon: 'automation', title: 'Autonomy acts', text: 'Approved actions run on their own, and people review the results.' },
          ],
          settings: set(),
        },
        {
          blockType: 'architecture',
          head: head({ eyebrow: 'Architecture', title: 'How data moves through Revnator' }),
          sources: [
            { icon: 'social', label: 'Social media' },
            { icon: 'forms', label: 'Form fills' },
            { icon: 'database', label: 'Your own data' },
          ],
          layers: [
            { name: 'Records', items: [{ icon: 'contacts', label: 'Contacts' }, { icon: 'accounts', label: 'Accounts' }] },
            { name: 'Outreach', items: [{ icon: 'mail', label: 'Email' }, { icon: 'message', label: 'WhatsApp' }] },
            { name: 'Scheduling', items: [{ icon: 'calendar', label: 'Meetings' }] },
            { name: 'Pipeline', items: [{ icon: 'deal', label: 'Deals' }] },
            { name: 'Reports', items: [{ icon: 'kpi', label: 'Dashboards' }] },
          ],
          bands: [
            { icon: 'plug', text: 'Integration and extensibility', ai: false },
            { icon: 'ai', text: 'Intelligence: data, workflows, patterns and context', ai: true },
          ],
          outcomeLabel: 'Outcome',
          outcome: 'Autonomous, accelerated, amplified revenue',
          settings: set('sunken'),
        },
        {
          blockType: 'moduleCards',
          head: head({ eyebrow: 'Modules', title: 'Twelve modules, ready on day one' }),
          settings: set(),
        },
        how('numbered', { eyebrow: 'How it works', title: 'Connect, orchestrate, accelerate' }, 'sunken'),
        flowBlock(
          {
            eyebrow: 'Example',
            title: 'From form fill to booked meeting, with no manual steps',
            lead: 'Capabilities used: Data, Operations and Analytics.',
          },
          'default',
          'flow',
        ),
        comparisonBlock({ eyebrow: 'Why one platform', title: 'One platform in place of three to five tools', layout: 'split' }, 'sunken'),
        closing(),
      ],
    },
    {
      slug: 'why-revnator',
      title: 'Why Revnator',
      description:
        'Most revenue teams juggle five to seven tools. Revnator puts CRM, sequences, pipeline, calendar, analytics and AI on one platform.',
      layout: [
        hero(
          'Why Revnator',
          'One platform in place of the whole stack',
          'Most revenue teams juggle five to seven tools. Revnator puts CRM, sequences, pipeline, calendar, analytics and AI on one record.',
          [btn('Start free', START), btn('See pricing', '/pricing', 'outline')],
        ),
        {
          blockType: 'cards',
          style: 'numbered',
          columns: '3',
          head: head({ eyebrow: 'The problem', title: 'A stack that works against you' }),
          items: why.problems.map((p) => ({ title: p.title, text: p.text })),
          settings: set(),
        },
        {
          blockType: 'comparisonTable',
          head: head({
            eyebrow: 'The solution',
            title: 'What it replaces',
            lead: 'Each tool on the left becomes a part of the same platform, working from the same data.',
            layout: 'split',
          }),
          beforeLabel: 'Separate tool',
          afterLabel: 'In Revnator',
          rows: why.replaces.map((r) => {
            const f = features.find((x) => x.slug === r.feature)
            return { before: r.tool, after: r.with, href: f ? `/platform/${moduleSlug(f.slug)}` : undefined }
          }),
          settings: set('sunken'),
        },
        {
          blockType: 'cards',
          style: 'plain',
          columns: '3',
          head: head({ eyebrow: 'Why teams choose it', title: 'Built for the way you sell' }),
          items: why.reasons.map((r) => ({ title: r.title, text: r.text, points: list(r.points) })),
          settings: set(),
        },
        comparisonBlock({ eyebrow: 'Side by side', title: 'Separate tools compared with one platform' }, 'sunken'),
        faq('Common questions', 'More on the pricing page and in the documentation.', why.faq),
        closing('Simplify your revenue stack'),
      ],
    },
    {
      slug: 'about',
      title: 'About',
      description: 'Revnator is a revenue accelerator platform for lean teams. We build for the people who generate revenue.',
      layout: [
        {
          ...hero(
            'Company',
            'Every business runs on revenue',
            'Profit and loss follow from it. So we build for the people who generate it: marketing, sales, partnerships, operations and customer success.',
          ),
          actions: [],
        } as Block,
        {
          blockType: 'statement',
          head: head({ eyebrow: 'Vision', title: 'Revenue software for lean teams' }),
          statement:
            'Revnator helps lean teams grow revenue by putting data, operations and analytics in one platform, with intelligence that works alongside people.',
          text: 'Revenue is sales volume multiplied by price. Volume comes from marketing, sales, partnerships and customer success. It rises with operational efficiency, which shortens the sales cycle, and with better support, which brings retention, upsell and referrals. Revnator gives each of those teams the same record to work from, so the effort of one adds to the others.',
          art: 'revenueEquation',
          settings: set(),
        },
        {
          blockType: 'cards',
          style: 'numbered',
          columns: '4',
          head: head({
            eyebrow: 'Our story',
            title: 'Why we started Revnator',
            lead: 'The revenue tools we used were bloated, expensive and built for IT departments, not for the people closing deals.',
          }),
          items: story.map((s) => ({ kicker: s.when, title: s.title, text: s.text })),
          settings: set('sunken', 'story'),
        },
        {
          blockType: 'cards',
          style: 'list',
          columns: '3',
          head: head({ eyebrow: 'What we believe', title: 'The rules behind every decision', layout: 'split' }),
          items: beliefs.map((b) => ({ title: b.title, text: b.text })),
          settings: set(),
        },
        {
          blockType: 'cards',
          style: 'numbered',
          columns: '4',
          head: head({ eyebrow: 'Principles', title: 'How we design the product' }),
          items: principles.map((p) => ({ title: p.title, text: p.text })),
          settings: set('sunken'),
        },
        {
          blockType: 'cards',
          style: 'timeline',
          columns: '3',
          head: head({ eyebrow: 'Milestones', title: 'Built one layer at a time' }),
          items: milestones.map((m) => ({
            kicker: m.when,
            title: m.title,
            text: m.text,
            current: Boolean((m as { current?: boolean }).current),
          })),
          settings: set(),
        },
        roadmapBlock({ eyebrow: 'Where we are going', title: 'The path to autonomous revenue' }, 'sunken'),
        {
          blockType: 'cards',
          style: 'person',
          columns: '2',
          head: head({
            eyebrow: 'The team',
            title: 'Meet the founder',
            lead: 'Revnator is a founder-led company, and the team is growing.',
            layout: 'split',
          }),
          items: [{ kicker: founder.role, title: founder.name, text: founder.bio }],
          settings: set(),
        },
        closing('Grow with us', 'See the platform, or tell us how your team generates revenue today.'),
      ],
    },
    {
      slug: 'pricing',
      title: 'Pricing',
      description: 'Start free. Paid plans from $15 per user a month, each with a 14-day trial and no card needed.',
      layout: [
        {
          blockType: 'pricingPlans',
          head: head({
            eyebrow: 'Pricing',
            title: 'Start free. Pay as the team grows.',
            lead: 'Every paid plan starts with a 14-day trial. No credit card needed.',
          }),
          annualDiscount: annualDiscount * 100,
          plans: plans.map((p) => ({
            name: p.name,
            monthlyPrice: p.monthly,
            featured: Boolean(p.featured),
            blurb: p.blurb,
            users: p.users,
            features: list(p.features),
            cta: { label: p.cta.label, href: p.cta.href === 'start' ? START : DEMO },
          })),
          note: 'Prices in USD, per user per month.',
          settings: set(),
        },
        {
          blockType: 'cards',
          style: 'plain',
          columns: '2',
          head: head({
            eyebrow: 'Enterprise',
            title: 'Teams of 20 or more',
            lead: 'SSO, SCIM, a dedicated onboarding lead, an SLA and priority support.',
            layout: 'split',
            link: { label: 'Talk to sales', href: DEMO },
          }),
          items: [],
          settings: set('sunken'),
        },
        {
          blockType: 'pricingCompare',
          head: head({ title: 'Compare plans' }),
          planNames: list(plans.map((p) => p.name)),
          groups: comparison.map((g) => ({
            group: g.group,
            rows: g.rows.map((r) => ({
              name: r.name,
              values: r.values.map((v) => ({ value: v === true ? 'yes' : v === false ? 'no' : v })),
            })),
          })),
          settings: set(),
        },
        faq('Questions', `Something else? Write to ${EMAIL.sales}.`, pricingFaq, 'sunken'),
        closing(),
      ],
    },
    {
      slug: 'solutions',
      title: 'Solutions',
      description:
        'Revnator by team, by use case and for agencies: marketing, sales, operations and leadership on one revenue platform.',
      layout: [
        {
          ...hero(
            'Solutions',
            'One platform, shaped around the work',
            'Start from your team, from the job you need done, or from the kind of business you run. Every route leads to the same record.',
          ),
          actions: [],
        } as Block,
        {
          blockType: 'teamCards',
          head: head({ eyebrow: 'By team', title: 'Every team that makes revenue' }),
          settings: set(),
        },
        {
          blockType: 'collectionList',
          head: head({ eyebrow: 'By use case', title: 'The jobs Revnator does' }),
          source: 'useCases',
          limit: 6,
          extraCards: [
            {
              icon: 'office',
              label: 'By business',
              title: 'Agencies',
              text: `${agencies.lead.split('. ')[0].replace(/\.$/, '')}.`,
              href: '/for/agencies',
              linkLabel: 'For agencies',
            },
          ],
          settings: set('sunken', 'use-cases'),
        },
        closing(),
      ],
    },
    {
      slug: 'for-agencies',
      title: agencies.title,
      description: agencies.lead,
      layout: [
        {
          ...hero('Solutions · Agencies', 'The revenue platform for client-first agencies', agencies.lead, [
            btn('Start free', START),
            btn('Talk to our team', DEMO, 'outline'),
          ]),
          highlights: list(agencies.kinds),
        } as Block,
        {
          blockType: 'cards',
          style: 'numbered',
          columns: '3',
          head: head({ eyebrow: 'How agencies work', title: 'Three workflows, one workspace', lead: `Built for ${agencies.kinds.join(', ').toLowerCase()}.` }),
          items: agencies.workflows.map((w) => ({ icon: w.icon, title: w.title, text: w.text, tag: w.tag })),
          settings: set(),
        },
        {
          blockType: 'cards',
          style: 'numbered',
          columns: '5',
          head: head({ eyebrow: 'End to end', title: 'From first email to renewal', lead: 'One workspace handles every stage of a client relationship.' }),
          items: agencies.steps.map((s) => {
            const f = features.find((x) => x.slug === s.feature)
            return {
              title: s.title,
              text: s.text,
              link: f ? { label: f.name, href: `/platform/${moduleSlug(f.slug)}` } : undefined,
            }
          }),
          settings: set('sunken'),
        },
        {
          blockType: 'moduleCards',
          head: head({ eyebrow: 'Recommended', title: 'The modules agencies use most' }),
          modules: agencies.stack.map((s) => moduleId(s)).filter((id): id is number => Boolean(id)),
          settings: set(),
        },
        closing('Run your agency on one platform', 'Free for one user. Paid plans start with a 14-day trial, no card needed.'),
      ],
    },
    {
      slug: 'support',
      title: 'Support',
      description: 'Documentation, email support, bug reports and feature requests for Revnator.',
      layout: [
        {
          ...hero('Support', 'How can we help?', 'Read the documentation, or write to the team. We reply to every message.'),
          actions: [],
        } as Block,
        {
          blockType: 'cards',
          style: 'icon',
          columns: '4',
          head: head({ title: 'Ways to get help' }),
          items: [
            { icon: 'book-open', title: 'Documentation', text: 'Step-by-step guides for every module.', link: { label: 'Browse the docs', href: '/docs' } },
            { icon: 'mail', title: 'Email support', text: 'Usually within 24 hours, often sooner. Monday to Friday, 9:00 to 18:00 IST.', link: { label: EMAIL.support, href: `mailto:${EMAIL.support}` } },
            { icon: 'warning', title: 'Report a bug', text: 'Use the feedback button in the app, or email a description and a screenshot.', link: { label: EMAIL.bugs, href: `mailto:${EMAIL.bugs}` } },
            { icon: 'ai-insight', title: 'Request a feature', text: 'Tell us what would help. Popular requests move up the roadmap.', link: { label: EMAIL.feedback, href: `mailto:${EMAIL.feedback}` } },
          ],
          settings: set(),
        },
        {
          blockType: 'collectionList',
          head: head({ eyebrow: 'Documentation', title: 'Browse by topic', layout: 'split', link: { label: 'Documentation home', href: '/docs' } }),
          source: 'docs',
          limit: 24,
          settings: set('sunken'),
        },
        faq('Questions', `Still stuck? Write to ${EMAIL.support}.`, supportFaq),
        closing('New to Revnator?', 'Start free, or book a walkthrough with the team.'),
      ],
    },
    {
      slug: 'contact',
      title: 'Contact and demo',
      description: 'Book a 30-minute walkthrough of your revenue process, or ask the Revnator team a question.',
      layout: [
        {
          blockType: 'contactForm',
          head: head({
            eyebrow: 'Contact',
            title: 'See Revnator with your own data',
            lead: 'Tell us a little about your team. We reply within one working day.',
            layout: 'split',
          }),
          steps: list([
            'A 30-minute walkthrough of your current revenue process',
            'A two-week pilot with one team',
            'A results review with your leadership',
          ]),
          channels: [
            { icon: 'mail', label: 'Sales', value: EMAIL.sales, href: `mailto:${EMAIL.sales}` },
            { icon: 'support', label: 'Customer support', value: EMAIL.support, href: `mailto:${EMAIL.support}` },
            { icon: 'deal', label: 'Partnerships', value: EMAIL.partnerships, href: `mailto:${EMAIL.partnerships}` },
            { icon: 'megaphone', label: 'Press', value: EMAIL.press, href: `mailto:${EMAIL.press}` },
            { icon: 'office', label: 'Office', value: 'Coimbatore, Tamil Nadu, India' },
            { icon: 'clock', label: 'Support hours', value: 'Monday to Friday, 9:00 to 18:00 IST' },
          ],
          successPath: '/contact/thanks',
          settings: set(),
        },
      ],
    },
    {
      slug: 'legal',
      title: 'Legal',
      description: 'How Revnator operates, protects your data and respects your privacy.',
      layout: [
        {
          blockType: 'collectionList',
          head: head({
            eyebrow: 'Legal',
            title: 'Legal documents',
            lead: 'How Revnator operates, protects your data and respects your privacy.',
          }),
          source: 'legal',
          limit: 24,
          settings: set(),
        },
      ],
    },
    {
      slug: 'news',
      title: 'Newsroom',
      description: 'Announcements, press contacts and brand assets from Revnator.',
      layout: [
        {
          blockType: 'pageHero',
          variant: 'section',
          eyebrow: 'Newsroom',
          title: 'News and announcements',
          lead: 'Product launches, company milestones and press resources from the Revnator team.',
          actions: [],
          showArt: true,
          settings: set(),
        },
        {
          blockType: 'collectionList',
          head: head({ eyebrow: 'Latest', title: 'Announcements', layout: 'split' }),
          source: 'news',
          limit: 12,
          emptyText:
            'Announcements will appear here as they are published. For what is new in the product, read the blog.',
          settings: set(),
        },
        {
          blockType: 'cards',
          head: head({
            eyebrow: 'For journalists',
            title: 'Press contact and brand assets',
            lead: `Media enquiries go to ${EMAIL.press}. We usually reply within 12 hours.`,
            link: { label: `Email ${EMAIL.press}`, href: `mailto:${EMAIL.press}` },
          }),
          style: 'icon',
          columns: '4',
          items: [
            ['Logo, full colour', '/brand/revnator-logo-dual.svg'],
            ['Logo, reversed', '/brand/revnator-logo-reversed.svg'],
            ['Symbol, full colour', '/brand/revnator-symbol-dual.svg'],
            ['Symbol, reversed', '/brand/revnator-symbol-reversed.svg'],
          ].map(([title, href]) => ({
            icon: 'file-text',
            title,
            text: 'SVG',
            link: { label: 'Download', href },
          })),
          settings: set('sunken'),
        },
      ],
    },
  ]
}

async function seedPages(payload: Payload, capIds: Map<string, number>, moduleId: (s?: string) => number | undefined) {
  const all = pages(capIds, moduleId)
  for (const p of all) {
    await upsert(payload, 'pages', p.slug, {
      title: p.title,
      hero: { type: 'none' },
      layout: p.layout,
      meta: { title: p.title, description: p.description },
      publishedAt: new Date().toISOString(),
      _status: 'published',
    })
  }
  console.log(`pages: ${all.length}`)
}

// ── Documentation ───────────────────────────────────────────────────────

/** Summary and icon for each docs section, from v2's docs.json. */
const DOC_SECTIONS: Record<string, [IconName, string]> = {
  'getting-started': ['accelerate', 'Set up a workspace, connect email and send a first sequence.'],
  workspace: ['workspace', 'The daily dashboard, briefing and suggestions queue.'],
  contacts: ['contacts', 'Import, organise and qualify the people you sell to.'],
  accounts: ['accounts', 'Company records, roll-ups and account health.'],
  enrichment: ['database', 'Fill in missing data with your own provider keys.'],
  email: ['sequences', 'Inbox, sequences, personalisation and reply tracking.'],
  pipeline: ['pipeline', 'Deals, stages and forecasting.'],
  calendar: ['calendar-check', 'Events, sync and public booking pages.'],
  tasks: ['tasks', 'Tasks, priorities and mission templates.'],
  'social-media': ['social', 'Compose, schedule and measure social posts.'],
  forms: ['forms', 'Build lead capture forms and embed them.'],
  reports: ['reports', 'Built-in reports and custom reports.'],
  'ai-features': ['ai', 'Where AI runs, credits and your own providers.'],
  integrations: ['plug', 'Connect inboxes, calendars and other tools.'],
  settings: ['shield-check', 'Profile, workspace, team permissions and billing.'],
  api: ['api', 'Authentication, endpoints, rate limits and webhooks.'],
  'mcp-server': ['agent', 'Let AI assistants work with your Revnator data.'],
}

/** v2's "Start here" cards on the docs home: [section, page, summary]. */
const DOC_START: [string, string, string][] = [
  ['getting-started', 'quick-start', 'Set up a workspace and send your first sequence in five minutes.'],
  ['contacts', 'importing-contacts', 'Bring your existing contacts in from a spreadsheet.'],
  ['api', 'authentication', 'Authenticate, call endpoints and handle rate limits.'],
]

async function seedDocs(payload: Payload) {
  const sections = await payload.find({ collection: 'doc-sections', limit: 200, depth: 0, pagination: false })
  let n = 0
  for (const s of sections.docs) {
    const v = DOC_SECTIONS[s.slug]
    if (!v) continue
    await payload.update({
      collection: 'doc-sections',
      id: s.id,
      data: { glyph: v[0], summary: v[1] },
      context: ctx,
      depth: 0,
    })
    n++
  }
  let started = 0
  for (const [section, page, summary] of DOC_START) {
    const sec = sections.docs.find((s) => s.slug === section)
    if (!sec) continue
    const found = await payload.find({
      collection: 'doc-pages',
      where: { and: [{ slug: { equals: page } }, { section: { equals: sec.id } }] },
      limit: 1,
      depth: 0,
    })
    if (!found.docs[0]) continue
    await payload.update({
      collection: 'doc-pages',
      id: found.docs[0].id,
      data: { startHere: true, summary },
      context: ctx,
      depth: 0,
    })
    started++
  }
  console.log(`doc sections: ${n}, start-here pages: ${started}`)

  // Legal hub order, as on v2.
  const LEGAL_ORDER = ['privacy-policy', 'terms-of-service', 'cookie-policy', 'security', 'acceptable-use', 'dpa']
  const legal = await payload.find({ collection: 'legal-documents', limit: 100, depth: 0, pagination: false })
  for (const d of legal.docs) {
    const i = LEGAL_ORDER.indexOf(d.slug)
    await payload.update({
      collection: 'legal-documents',
      id: d.id,
      data: { order: i === -1 ? 99 : i + 1 },
      context: ctx,
      depth: 0,
    })
  }
  console.log(`legal documents ordered: ${legal.docs.length}`)
}

const payload = await getPayload({ config })
const { capIds, moduleIds } = await seedCollections(payload)
await seedGlobals(payload)
await seedPages(payload, capIds, moduleIds)
await seedDocs(payload)
console.log('seed:v2 done')
process.exit(0)
