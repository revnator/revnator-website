/**
 * Loads the v2 content (the files next to this one) into Payload.
 *
 * Two modes:
 * - `overwrite`: used by `npm run seed:v2` on a personal branch. Every field
 *   gets the v2 value. Running it twice gives the same result.
 * - `fill`: used by the one-time content migration on dev, qual and
 *   production. Documents that don't exist are created in full. On documents
 *   that do exist, a field is written only when it is empty, or when it still
 *   holds v1 wording that contradicts the positioning (see `isStale`).
 *   Anything an editor has written is kept, and logged as kept.
 *
 * Matching is by slug. Hooks run with `disableRevalidate`, because there is
 * no Next.js cache to clear outside the app; the deploy that runs the
 * migration builds fresh pages anyway.
 */
import type { CollectionSlug, GlobalSlug, Payload, PayloadRequest } from 'payload'

import type { Footer, Header, Page } from '@/payload-types'
import type { IconName } from '@/design-system/icons'
import { BRAND_NAME, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '@/lib/v2/brand'
import { DEFAULT_PAGES } from '@/lib/v2/defaultPages'
import { SITE_TEXT } from '@/lib/v2/siteText'

import { comparisonRows, flow, howItWorks, roadmap, story, beliefs, principles, milestones, founder } from './company'
import { agencies, supportFaq, why } from './legacy'
import { modules as v2Capabilities } from './modules'
import { comparison, plans, pricingFaq, annualDiscount } from './pricing'
import { teams } from './teams'
import featuresRaw from './features.json'
import resourcesRaw from './resources.json'
import useCasesRaw from './usecases.json'

export type LoadMode = 'overwrite' | 'fill'
export type LoadOptions = {
  mode: LoadMode
  /** The migration's request, so every write joins its transaction. */
  req?: Partial<PayloadRequest>
  log?: (message: string) => void
}

const ctx = { disableRevalidate: true }

// ── Fill rules ──────────────────────────────────────────────────────────

/**
 * v1 wording the positioning rules out (PRODUCT.md, AGENTS.md). A field
 * holding it is treated as empty in fill mode, so the v2 value replaces it.
 * "Revnato" is the truncated site name in production's Site settings.
 */
const STALE: RegExp[] = [
  /\bB2B Sales OS\b/i,
  /\bsales OS\b/i,
  /\bAI SDR\b/i,
  /\bAI sales (agent|assistant)\b/i,
  /\bfree trial\b/i,
  /\bstart free\b/i,
  /^Revnato$/,
]

export const isStale = (value: unknown): boolean =>
  typeof value === 'string' && STALE.some((re) => re.test(value))

const isEmpty = (value: unknown): boolean =>
  value === null ||
  value === undefined ||
  value === '' ||
  value === false ||
  value === 0 ||
  (Array.isArray(value) && value.length === 0)

const isGroup = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Stored values carry row ids and empty fields the incoming data doesn't; compare without them. */
const normalise = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(normalise)
  if (isGroup(value)) {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) {
      if (k === 'id' || isEmpty(v)) continue
      out[k] = normalise(v)
    }
    return out
  }
  return value
}
const same = (a: unknown, b: unknown) => JSON.stringify(normalise(a)) === JSON.stringify(normalise(b))

/**
 * The changes fill mode makes to one document: incoming values for fields that
 * are empty or stale. Groups merge field by field; arrays and relationships are
 * replaced only when empty, never merged. `kept` lists fields left as they are
 * although v2 has a different value.
 */
export function fillChanges(
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>,
  path = '',
  kept: string[] = [],
): { changes: Record<string, unknown>; kept: string[] } {
  const changes: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(incoming)) {
    if (value === undefined || isEmpty(value)) continue
    const current = existing[key]
    if (isGroup(value) && isGroup(current)) {
      const inner = fillChanges(current, value, `${path}${key}.`, kept)
      if (Object.keys(inner.changes).length) changes[key] = { ...current, ...inner.changes }
      continue
    }
    if (isEmpty(current) || isStale(current)) {
      changes[key] = value
    } else if (!isGroup(value) && !same(current, value)) {
      kept.push(`${path}${key}`)
    }
  }
  return { changes, kept }
}

type Doc = Record<string, unknown> & { id: number }

function makeWriter(payload: Payload, { mode, req, log = () => {} }: LoadOptions) {
  const keptReport = (what: string, kept: string[]) => {
    if (kept.length) log(`${what}: kept existing ${kept.join(', ')}`)
  }

  /** Update an existing document: everything in overwrite mode, gaps only in fill mode. */
  async function patch(collection: CollectionSlug, id: number, data: Record<string, unknown>, label: string) {
    let write = data
    if (mode === 'fill') {
      const current = (await payload.findByID({ collection, id, depth: 0, req })) as unknown as Doc
      const { changes, kept } = fillChanges(current, data)
      keptReport(label, kept)
      write = changes
    }
    if (!Object.keys(write).length) return
    // The Local API types data per collection; this helper is shared, so it is loosened here.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await payload.update({ collection, id, data: write as any, context: ctx, depth: 0, req })
  }

  /** Create or update one document, matched by slug. Returns its id. */
  async function upsert(collection: CollectionSlug, slug: string, data: Record<string, unknown>): Promise<number> {
    const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, req })
    const doc = found.docs[0] as { id: number } | undefined
    if (doc) {
      await patch(collection, doc.id, data, `${collection}/${slug}`)
      return doc.id
    }
    const created = await payload.create({
      collection,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: { ...data, slug } as any,
      context: ctx,
      depth: 0,
      req,
    })
    return (created as { id: number }).id
  }

  /**
   * Update a global. `force` holds fields that replace what is stored in fill
   * mode too: the caller has already checked that they hold v1 data.
   */
  async function patchGlobal(slug: GlobalSlug, data: Record<string, unknown>, force: Record<string, unknown> = {}) {
    let write = data
    if (mode === 'fill') {
      const current = (await payload.findGlobal({ slug, depth: 0, req })) as unknown as Record<string, unknown>
      const { changes, kept } = fillChanges(current, data)
      keptReport(`global ${slug}`, kept.filter((k) => !(k in force)))
      write = { ...changes, ...force }
      if (Object.keys(force).length) log(`global ${slug}: replaced v1 ${Object.keys(force).join(', ')}`)
    }
    if (!Object.keys(write).length) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await payload.updateGlobal({ slug, data: write as any, context: ctx, depth: 0, req })
  }

  async function idsBySlug(collection: CollectionSlug) {
    const res = await payload.find({ collection, limit: 200, depth: 0, pagination: false, req })
    return new Map((res.docs as { id: number; slug?: string | null }[]).map((d) => [d.slug ?? '', d.id]))
  }

  return { payload, mode, req, log, patch, upsert, patchGlobal, idsBySlug }
}

type Writer = ReturnType<typeof makeWriter>

/** v2 feature slugs that differ from the module slugs already in the database. */
const MODULE_SLUG: Record<string, string> = { 'apps-and-api': 'integrations' }
export const moduleSlug = (s: string) => MODULE_SLUG[s] ?? s

/**
 * Modules whose slug changed. The seed renames the existing document, so its
 * id and relationships survive; next.config redirects the old URL.
 */
const RENAMED_MODULES: Record<string, string> = { 'ai-sdr': 'revenue-intelligence' }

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
  'revenue-intelligence': 'Revenue Intelligence',
  integrations: 'Integrations & API',
}

/**
 * A meta description from a lead: the first sentences that fit in 160
 * characters. When that leaves less than 100 (a short first sentence and a
 * long second), the next sentence is kept up to its last comma that fits.
 */
export function metaDescription(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text]
  let out = ''
  for (const s of sentences) {
    if ((out + s).trim().length > 160) break
    out += s
  }
  out = out.trim()
  if (out.length >= 100 || text.trim().length <= out.length) return out || `${text.slice(0, 157)}...`
  const cut = text.replace(/\s+/g, ' ').trim().slice(0, 160)
  const comma = cut.lastIndexOf(', ')
  const end = comma > out.length ? comma : cut.lastIndexOf(' ')
  return `${cut.slice(0, end).replace(/[,;:]$/, '')}.`
}

const BETA = '/get-started'
const DEMO = '/contact?intent=demo'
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

// ── Collections ─────────────────────────────────────────────────────────

async function seedCollections(payload: Payload, w: Writer) {
  const { upsert, patch, idsBySlug, req } = w
  const log = w.log
  for (const [from, to] of Object.entries(RENAMED_MODULES)) {
    const [old] = (await payload.find({ collection: 'modules', where: { slug: { equals: from } }, limit: 1, depth: 0, req })).docs
    const taken = (await payload.find({ collection: 'modules', where: { slug: { equals: to } }, limit: 1, depth: 0, req })).totalDocs
    if (old && !taken) {
      await payload.update({ collection: 'modules', id: old.id, data: { slug: to }, context: ctx, req })
      log(`modules: renamed ${from} to ${to}`)
    }
  }

  const moduleIds = await idsBySlug('modules')
  const docIds = await idsBySlug('doc-sections')
  const moduleId = (s?: string) => (s ? moduleIds.get(moduleSlug(s)) : undefined)

  // Capabilities first (without teams), so solutions can point at them.
  const capIds = new Map<string, number>()
  for (const [i, c] of v2Capabilities.entries()) {
    const id = await upsert('capabilities', c.slug, {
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
  log(`capabilities: ${capIds.size}`)

  const teamIds = new Map<string, number>()
  for (const [i, t] of teams.entries()) {
    const id = await upsert('solutions', t.slug, {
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
  log(`solutions: ${teamIds.size}`)

  for (const c of v2Capabilities) {
    await patch(
      'capabilities',
      capIds.get(c.slug)!,
      { teams: c.teams.map((t) => teamIds.get(t)!).filter(Boolean) },
      `capabilities/${c.slug}`,
    )
  }

  let updated = 0
  for (const [i, f] of features.entries()) {
    const id = moduleIds.get(moduleSlug(f.slug))
    if (!id) {
      console.warn(`modules: no module with slug "${moduleSlug(f.slug)}", skipped`)
      continue
    }
    await patch('modules', id, {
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
        // The v1 SEO fields still said "B2B Sales OS"; derive them from the v2 copy.
        meta: { title: f.name, description: metaDescription(f.lead) },
    }, `modules/${moduleSlug(f.slug)}`)
    updated++
  }
  log(`modules updated: ${updated}`)

  const useCaseIds = await idsBySlug('use-cases')
  for (const [i, u] of useCases.entries()) {
    const id = useCaseIds.get(u.slug)
    if (!id) {
      console.warn(`use cases: no use case with slug "${u.slug}", skipped`)
      continue
    }
    await patch('use-cases', id, {
        designIcon: u.icon,
        // Menus show the short name; this one reads better as the discipline.
        shortName: u.slug === 'sales-operations' ? 'Revenue operations' : u.name,
        pageTitle: u.title,
        lead: u.lead,
        problemsTitle: u.problemsTitle,
        problems: u.problems,
        sections: rows(u.sections),
        modules: u.features.map((s) => moduleId(s)!).filter(Boolean),
        closingTitle: u.closing,
        order: i + 1,
    }, `use-cases/${u.slug}`)
  }
  log(`use cases updated: ${useCases.length}`)

  for (const r of resources) {
    await upsert('resources', r.slug, {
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
      // Customer stories and the two research reports carry unverified
      // figures, so they stay hidden until real numbers replace them.
      isPublished: !r.draft,
      publishedAt: new Date('2026-01-15').toISOString(),
    })
  }
  log(`resources: ${resources.length}`)

  return { capIds, teamIds, moduleIds: moduleId }
}

// ── Globals ─────────────────────────────────────────────────────────────

async function seedGlobals(w: Writer) {
  const { patchGlobal, log } = w
  // Matches the shell the site showed before the header and footer moved to
  // Payload. Groups with an automatic source fill themselves; typed links with
  // beforeAuto sit in front of the automatic ones.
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
        // The blog has its own item in the bar, so this menu holds the library only.
        { title: 'Learn', source: 'resourceTypes', links: [] },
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
    { label: 'Blog', href: '/blog' },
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
            { label: 'Contact', href: '/contact', icon: 'mail', text: 'Book a walkthrough or ask a question.' },
          ],
        },
      ],
      feature: { eyebrow: 'Our story', title: 'Why we started Revnator', href: '/about#story' },
    },
  ]

  // The second button. No public app login yet, so it is the demo. v1 used
  // it for "Log in" → /login (or the app); that pair is replaced as a whole,
  // because the label alone isn't stale wording.
  const header = w.mode === 'fill' ? await w.payload.findGlobal({ slug: 'header', depth: 0, req: w.req }) : null
  const v1Login = Boolean(header?.loginHref && /\/login\b|app\.revnator\.com/.test(header.loginHref))
  await patchGlobal(
    'header',
    { navItems, primaryCtaText: 'Sign up for beta', primaryCtaHref: BETA, loginText: 'Book a demo', loginHref: DEMO },
    v1Login ? { loginText: 'Book a demo', loginHref: DEMO } : {},
  )

  // The site falls back to SITE_TEXT when these are empty; seeding them puts
  // the same wording in the admin so editors see what each field controls.
  const st = SITE_TEXT
  await patchGlobal('site-settings', {
      siteName: BRAND_NAME,
      tagline: 'The revenue accelerator platform for lean teams',
      defaultMetaTitle: DEFAULT_TITLE,
      defaultMetaDescription: DEFAULT_DESCRIPTION,
      contactEmail: EMAIL.sales,
      supportEmail: EMAIL.support,
      closing: { title: st.closing.title, lead: st.closing.lead, steps: list(st.closing.steps) },
      formText: {
        labels: st.forms.labels,
        messages: st.forms.messages,
        contact: { ...st.forms.contact, teams: list(st.forms.contact.teams) },
        resource: { ...st.forms.resource, teamSizes: list(st.forms.resource.teamSizes) },
        signup: st.forms.signup,
      },
      notFound: st.errors.notFound,
      errorPage: {
        eyebrow: st.errors.error.eyebrow,
        title: st.errors.error.title,
        lead: st.errors.error.lead,
        retryLabel: st.errors.error.retryLabel,
        homeLabel: st.errors.error.homeLabel,
      },
  })

  const columns: Footer['columns'] = [
    {
      title: 'Platform',
      source: 'capabilities',
      links: [
        { label: 'Overview', href: '/platform', beforeAuto: true },
        { label: 'Why Revnator', href: '/why-revnator' },
      ],
    },
    {
      title: 'Solutions',
      source: 'solutions',
      links: [
        { label: 'CRM', href: '/use-cases/crm' },
        { label: 'Lead generation', href: '/use-cases/lead-generation' },
        { label: 'Prospecting and accounts', href: '/use-cases/prospect-and-manage' },
        { label: 'Forecasting', href: '/use-cases/forecast-and-plan' },
        { label: 'Revenue operations', href: '/use-cases/sales-operations' },
        { label: 'Agencies', href: '/for/agencies' },
      ],
    },
    {
      title: 'Resources',
      source: 'resourceTypes',
      links: [
        { label: 'All resources', href: '/resources', beforeAuto: true },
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
        { label: 'Blog', href: '/blog' },
        { label: 'Newsroom', href: '/news' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Trust',
      source: 'manual',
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

  // v1 footer columns are typed link lists only. v2 columns fill from the
  // collections (source) and place typed links first (beforeAuto). A footer
  // with neither is still the v1 footer, so its columns are replaced.
  const footer = w.mode === 'fill' ? await w.payload.findGlobal({ slug: 'footer', depth: 0, req: w.req }) : null
  const v1Columns = Boolean(
    footer?.columns?.length &&
      footer.columns.every(
        (c) => (c.source ?? 'manual') === 'manual' && !(c.links ?? []).some((l) => l.beforeAuto),
      ),
  )
  await patchGlobal('footer', {
      columns,
      description: 'The revenue accelerator platform for lean teams.',
      contactEmail: EMAIL.sales,
      copyrightText: 'Revnator. All rights reserved.',
      bottomLinks: [
        { label: 'Sign up for beta', href: BETA },
        { label: 'Contact', href: '/contact' },
      ],
      // No verified social profiles yet. Add them in Settings → Footer.
      socialLinks: [],
    },
    v1Columns ? { columns } : {},
  )
  await patchGlobal('resources-page', {
      heading: 'Guides, reports and templates for revenue teams',
      subheading: 'Material from the Revnator team on marketing, outreach, pipeline and forecasting.',
      meta: {
        title: 'Resources',
        description: 'Ebooks, reports, templates and webinars from Revnator on marketing, outreach, pipeline and forecasting.',
      },
  })
  log('globals: header, footer, resources-page')
}

// ── Pages ───────────────────────────────────────────────────────────────
//
// Page rules (docs/design-system-rules.md): one primary action, "Sign up for
// beta"; eyebrows only where they add information; no section repeated from
// another page under the same heading; each page ends on its own closing.

type Block = Page['layout'][number]
type Head = { eyebrow?: string; title?: string; lead?: string; layout?: 'stacked' | 'split'; link?: { label?: string; href?: string } }
type Bg = 'default' | 'sunken'

const head = (h: Head) => ({ layout: 'stacked' as const, ...h })
const set = (background: Bg = 'default', anchor?: string) => ({ background, anchor })
const btn = (label: string, href: string, style: 'primary' | 'outline' = 'primary') => ({ label, href, style })
const betaDemo = [btn('Sign up for beta', BETA), btn('Book a demo', DEMO, 'outline')]

const hero = (title: string, lead: string, actions = betaDemo, eyebrow?: string): Block => ({
  blockType: 'pageHero',
  variant: 'section',
  eyebrow,
  title,
  lead,
  actions,
  showArt: true,
  settings: set(),
})

/** The early-access steps. Shown only where signing up is the page's main job. */
const BETA_STEPS = list([
  'Sign up for the beta',
  'A 30-minute call to map your revenue process',
  'Your workspace, set up with your own data',
])

/**
 * A closing with `steps` renders as the dark field with the numbered steps
 * (home, pricing). Without steps it renders as the light end band, so the
 * dark closing keeps its weight where it matters.
 */
const closing = (
  title: string,
  lead = 'Revnator is in early access. Sign up and we set up your workspace with you.',
  steps = false,
): Block => ({
  blockType: 'closing',
  title,
  lead,
  actions: betaDemo,
  offer: steps ? BETA_STEPS : [],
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
): { slug: string; title: string; metaTitle?: string; description: string; layout: Block[] }[] {
  const how = (h: Head, bg: Bg): Block => ({
    blockType: 'howItWorks',
    head: head(h),
    display: 'animated',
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
      metaTitle: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      layout: [
        // Hero: the platform story explainer (PlatformStory) renders under this text.
        {
          blockType: 'pageHero',
          variant: 'cover',
          // No eyebrow: the heading already says "platform".
          title: 'One platform for the whole of revenue.',
          lead: 'Revnator brings your data, the work of marketing, sales, operations and leadership, and the intelligence that reads across all of it into one platform, so every team works from the same picture and revenue moves faster.',
          actions: betaDemo,
          settings: set(),
        },
        {
          blockType: 'statement',
          head: head({ title: 'Revenue needs your team’s judgement and what the data shows' }),
          statement: 'People bring instinct, experience and context. The machine brings memory, patterns and scale. Revnator puts both on the same record.',
          text: 'We call these subjective and objective intelligence. The machine complements your people. It does not replace them.',
          art: 'twoIntelligences',
          settings: set(),
        },
        {
          blockType: 'capabilityTiles',
          head: head({
            title: 'Six capabilities on one data model',
            lead: 'Start with the capability you need most. Every module reads and writes the same record, so the next one adds to what you have.',
            layout: 'split',
            link: { label: 'How the platform fits together', href: '/platform' },
          }),
          settings: set('sunken'),
        },
        how(
          {
            title: 'Connect, orchestrate, accelerate',
            lead: 'Bring your data in once. Revnator runs the work from it, then shows where revenue is at risk and what to do next.',
          },
          'default',
        ),
        {
          blockType: 'teamCards',
          head: head({
            title: 'Built for the four teams that make revenue',
            lead: 'Each team brings what it knows. Each one gets back a clearer picture than it could build alone.',
            layout: 'split',
          }),
          settings: set('sunken'),
        },
        comparisonBlock(
          {
            title: 'One platform in place of three to five tools',
            lead: 'When every tool keeps its own copy of the customer, every team works from a different version of the truth.',
            layout: 'split',
            link: { label: 'Why one platform', href: '/why-revnator' },
          },
          'default',
        ),
        roadmapBlock(
          {
            title: 'The path to autonomous revenue',
            lead: 'Intelligence takes on more of the routine work at each stage. People set the rules and make the decisions throughout.',
            layout: 'split',
          },
          'sunken',
        ),
        closing('Run your revenue on one platform', undefined, true),
      ],
    },
    {
      slug: 'platform',
      title: 'Platform',
      description:
        'Six capabilities and twelve modules on one data model: data, operations, analytics, intelligence, integration and Whiteboard.',
      layout: [
        hero(
          'Six capabilities and twelve modules on one record',
          'Every module reads and writes the same record. Intelligence reads across all of them, and integration connects the tools you keep.',
        ),
        {
          blockType: 'architecture',
          head: head({
            title: 'How a lead becomes revenue',
            lead: 'Social media and form fills, plus your own data, become contacts and accounts. Outreach books the meeting, the deal moves through the pipeline, and reports read all of it.',
          }),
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
            { icon: 'plug', text: 'Integration and extensibility: data in and out, your choice of models', ai: false },
            { icon: 'ai', text: 'Intelligence: data, orchestration, patterns and context', ai: true },
          ],
          outcomeLabel: 'Outcome',
          outcome: 'Autonomous, accelerated, amplified revenue',
          settings: set('sunken'),
        },
        {
          blockType: 'cards',
          style: 'list',
          columns: '3',
          head: head({
            title: 'Three rules the platform follows',
            lead: 'They decide how every module is built.',
          }),
          items: [
            { title: 'One record', text: 'A shared data model and workflow engine sit under every module. Nothing is copied between tools.' },
            { title: 'Intelligence informs', text: 'It reads across the whole platform, names the next step, says why and shows how sure it is.' },
            { title: 'Autonomy acts within your rules', text: 'Actions you approve run on their own and are logged. People review the results and change the rules.' },
          ],
          settings: set(),
        },
        {
          blockType: 'moduleCards',
          head: head({
            title: 'The twelve modules',
            lead: 'Grouped by capability. Each one works on its own and adds to the others.',
            layout: 'split',
          }),
          settings: set('sunken'),
        },
        flowBlock(
          {
            title: 'From form fill to booked meeting, with no manual steps',
            lead: 'Three of the five steps run on their own. The buyer does the other two. Capabilities used: Data, Operations and Analytics.',
            layout: 'split',
          },
          'default',
          'flow',
        ),
        closing('See the platform with your own data', 'Sign up for the beta and we map your revenue process onto it with you.'),
      ],
    },
    {
      slug: 'why-revnator',
      title: 'Why Revnator',
      description:
        'Lean revenue teams juggle five to seven tools. Revnator runs data, outreach, scheduling, pipeline and reports on one record.',
      layout: [
        hero(
          'One revenue platform in place of the whole stack',
          'Lean revenue teams juggle five to seven tools. Revnator runs data, outreach, scheduling, pipeline and reports on one record, with intelligence across it.',
          [btn('Sign up for beta', BETA), btn('See the platform', '/platform', 'outline')],
        ),
        {
          blockType: 'cards',
          style: 'numbered',
          columns: '3',
          head: head({ title: 'A stack that works against you' }),
          items: why.problems.map((p) => ({ title: p.title, text: p.text })),
          settings: set(),
        },
        {
          blockType: 'comparisonTable',
          head: head({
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
          head: head({ title: 'Built for the way lean teams work' }),
          items: why.reasons.map((r) => ({ title: r.title, text: r.text, points: list(r.points) })),
          settings: set(),
        },
        faq('Common questions', 'More on the pricing page and in the documentation.', why.faq, 'sunken'),
        closing('Simplify your revenue stack'),
      ],
    },
    {
      slug: 'about',
      title: 'About',
      description: 'Revnator is the revenue accelerator platform for lean teams. We build for the people who generate revenue.',
      layout: [
        // No dark hero here: the story is the page, so the timeline opens it
        // and its heading becomes the h1.
        {
          blockType: 'cards',
          style: 'timeline',
          columns: '3',
          head: head({
            title: 'Every business runs on revenue, so we build for the people who generate it',
            lead: 'The revenue tools we used were bloated, expensive and built for IT departments, not for the people closing deals. This is how Revnator started, and where it is going.',
          }),
          items: [...story.slice(0, 2), ...milestones.slice(3)].map((m) => ({
            kicker: m.when,
            title: m.title,
            text: m.text,
            current: Boolean((m as { current?: boolean }).current),
          })),
          settings: set('default', 'story'),
        },
        {
          blockType: 'statement',
          head: head({ title: 'Revenue software for lean teams' }),
          statement:
            'Revnator helps lean teams grow revenue by putting data, operations and analytics in one platform, with intelligence that works alongside people.',
          text: 'Revenue is sales volume multiplied by price. Volume comes from marketing, sales, partnerships and customer success. It rises with operational efficiency, which shortens the sales cycle, and with better support, which brings retention, upsell and referrals. Revnator gives each of those teams the same record to work from, so the effort of one adds to the others.',
          art: 'revenueEquation',
          settings: set('sunken'),
        },
        {
          blockType: 'cards',
          style: 'list',
          columns: '3',
          head: head({ title: 'The rules behind every decision', layout: 'split' }),
          items: [...beliefs, ...principles.map((p) => ({ title: p.title, text: p.text }))].map((b) => ({
            title: b.title,
            text: b.text,
          })),
          settings: set(),
        },
        {
          blockType: 'cards',
          style: 'person',
          columns: '2',
          head: head({
            title: 'Meet the founder',
            lead: 'Revnator is a founder-led company, and the team is growing.',
            layout: 'split',
          }),
          items: [{ kicker: founder.role, title: founder.name, text: founder.bio }],
          settings: set('sunken'),
        },
        closing('Grow with us', 'Sign up for the beta, or tell us how your team generates revenue today.'),
      ],
    },
    {
      slug: 'pricing',
      title: 'Pricing',
      metaTitle: 'Pricing',
      description: 'Revnator plans, from Free for one user to Pro at $55 per user a month. Priced per user, with 20% off annual billing.',
      layout: [
        {
          blockType: 'pricingPlans',
          head: head({
            title: 'Pay as the team grows',
            lead: 'Priced per user, per month. Move up a plan when the team grows, and keep the same records.',
          }),
          annualDiscount: annualDiscount * 100,
          plans: plans.map((p) => ({
            name: p.name,
            monthlyPrice: p.monthly,
            featured: Boolean(p.featured),
            blurb: p.blurb,
            users: p.users,
            features: list(p.features),
            cta: { label: p.cta.label, href: p.cta.href === 'beta' ? BETA : DEMO },
          })),
          note: 'Prices in USD, per user per month.',
          settings: set(),
        },
        {
          blockType: 'cards',
          style: 'plain',
          columns: '2',
          head: head({
            title: 'Teams of 20 or more',
            lead: 'SSO, SCIM, a dedicated onboarding lead, an SLA and priority support.',
            layout: 'split',
            link: { label: 'Talk to us', href: DEMO },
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
        closing('Pick a plan, and we set it up with you', 'A call to map your revenue process, then your workspace with your own data in it.', true),
      ],
    },
    {
      slug: 'solutions',
      title: 'Solutions',
      description:
        'Revnator by team, by use case and for agencies: marketing, sales, operations and leadership on one revenue platform.',
      layout: [
        hero(
          'One platform, shaped around the work',
          'Start from your team, from the job you need done, or from the kind of business you run. Every route leads to the same record.',
          [],
        ),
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
        closing('Find where Revnator fits your team', 'Sign up for the beta and we map it onto how your teams work today.'),
      ],
    },
    {
      slug: 'for-agencies',
      title: agencies.title,
      description: agencies.lead,
      layout: [
        // Agencies get their own shape: a plain hero, the three workflows as
        // alternating rows, then the client lifecycle as a process flow.
        {
          ...hero(
            'The revenue platform for client-first agencies',
            agencies.lead,
            [btn('Sign up for beta', BETA), btn('Talk to our team', DEMO, 'outline')],
            'Solutions · Agencies',
          ),
          showArt: false,
          highlights: list(agencies.kinds),
        } as Block,
        {
          blockType: 'pointRows',
          head: head({ title: 'Three workflows, one workspace', lead: 'Built for marketing agencies, creative studios, PR firms and consultancies.' }),
          rows: agencies.workflows.map((w) => ({ eyebrow: w.tag, title: w.title, text: w.text, points: list(w.points) })),
          settings: set(),
        },
        {
          blockType: 'flow',
          head: head({ title: 'From first email to renewal', lead: 'One workspace handles every stage of a client relationship.' }),
          steps: agencies.steps.map((s) => ({ title: s.title, text: s.text, icon: s.icon, who: s.who })),
          settings: set('sunken'),
        },
        {
          blockType: 'moduleCards',
          head: head({ title: 'The modules agencies use most' }),
          modules: agencies.stack.map((s) => moduleId(s)).filter((id): id is number => Boolean(id)),
          settings: set(),
        },
        closing('Run your agency on one platform'),
      ],
    },
    {
      slug: 'support',
      title: 'Support',
      description:
        'Revnator support: step-by-step documentation for every module, email support on weekdays, and the addresses for bug reports and feature requests.',
      layout: [
        hero('How can we help?', 'Read the documentation, or write to the team. We reply to every message.', []),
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
          head: head({ title: 'Browse by topic', layout: 'split', link: { label: 'Documentation home', href: '/docs' } }),
          source: 'docs',
          limit: 24,
          settings: set('sunken'),
        },
        faq('Questions', `Still stuck? Write to ${EMAIL.support}.`, supportFaq),
        closing('New to Revnator?', 'Sign up for the beta, or book a walkthrough with the team.'),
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
            title: 'Talk to the Revnator team',
            lead: 'Book a walkthrough of your revenue process, or ask a question. We reply within one working day.',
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
      description:
        'The terms, privacy policy and data processing documents that govern Revnator: how we operate, how we protect your data and how we respect your privacy.',
      layout: [
        {
          blockType: 'collectionList',
          head: head({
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
      description:
        'Revnator announcements, product news and the press kit: logos in full colour and reversed, and a press contact who usually replies within 12 hours.',
      layout: [
        {
          blockType: 'pageHero',
          variant: 'section',
          title: 'News and announcements',
          lead: 'Product launches, company milestones and press resources from the Revnator team.',
          actions: [],
          showArt: true,
          settings: set(),
        },
        {
          blockType: 'collectionList',
          head: head({ title: 'Announcements', layout: 'split' }),
          source: 'news',
          limit: 12,
          emptyText:
            'Announcements will appear here as they are published. For what is new in the product, read the blog.',
          settings: set(),
        },
        {
          blockType: 'cards',
          head: head({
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

async function seedPages(w: Writer, capIds: Map<string, number>, moduleId: (s?: string) => number | undefined) {
  const { upsert, log } = w
  const all = [...pages(capIds, moduleId), ...DEFAULT_PAGES]
  for (const p of all) {
    await upsert('pages', p.slug, {
      title: p.title,
      hero: { type: 'none' },
      layout: p.layout,
      meta: {
        title: p.metaTitle ?? p.title,
        description: p.description,
        noIndex: 'noIndex' in p ? Boolean(p.noIndex) : false,
      },
      publishedAt: new Date().toISOString(),
      _status: 'published',
    })
  }
  log(`pages: ${all.length}`)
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

async function seedDocs(w: Writer) {
  const { payload, patch, req, log } = w
  const sections = await payload.find({ collection: 'doc-sections', limit: 200, depth: 0, pagination: false, req })
  let n = 0
  for (const s of sections.docs) {
    const v = DOC_SECTIONS[s.slug]
    if (!v) continue
    await patch('doc-sections', s.id, { glyph: v[0], summary: v[1] }, `doc-sections/${s.slug}`)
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
      req,
    })
    if (!found.docs[0]) continue
    await patch('doc-pages', found.docs[0].id, { startHere: true, summary }, `doc-pages/${page}`)
    started++
  }
  log(`doc sections: ${n}, start-here pages: ${started}`)

  // Legal hub order, as on v2.
  const LEGAL_ORDER = ['privacy-policy', 'terms-of-service', 'cookie-policy', 'security', 'acceptable-use', 'dpa']
  const legal = await payload.find({ collection: 'legal-documents', limit: 100, depth: 0, pagination: false, req })
  for (const d of legal.docs) {
    const i = LEGAL_ORDER.indexOf(d.slug)
    await patch('legal-documents', d.id, { order: i === -1 ? 99 : i + 1 }, `legal-documents/${d.slug}`)
  }
  log(`legal documents ordered: ${legal.docs.length}`)
}

/** Load the v2 content. See the top of this file for the two modes. */
export async function loadV2Content(payload: Payload, options: LoadOptions): Promise<void> {
  const w = makeWriter(payload, options)
  const { capIds, moduleIds } = await seedCollections(payload, w)
  await seedGlobals(w)
  await seedPages(w, capIds, moduleIds)
  await seedDocs(w)
  w.log(`v2 content loaded (${options.mode})`)
}
