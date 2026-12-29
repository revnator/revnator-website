import type { IconName } from '@/design-system/icons'
import type { Footer, Header } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

import { getCapabilities, getSolutions } from './data'
import { getResources, getUseCases } from './pages'
import { RESOURCE_TYPE_ORDER, getResourceTypes } from './resources'

// The site header and footer, read from Settings → Header and Settings →
// Footer. A menu group or footer column with an automatic source lists the
// published capabilities, teams, use cases or resource types, so a new one
// appears in the menu without editing the menu.

export type NavLink = { label: string; href: string; text?: string; icon?: IconName }
export type NavGroup = { title: string; links: NavLink[] }
export type NavItem =
  | { label: string; href: string }
  | {
      label: string
      menu: NavGroup[]
      feature?: { eyebrow: string; title: string; href: string; linkLabel: string }
      overview?: { label: string; href: string }
    }
export type ShellLink = { label: string; href: string }
export type ShellActions = {
  primary: ShellLink
  /** The quieter action. Null when the editor leaves it empty. */
  secondary: ShellLink | null
}
export type FooterColumn = { title: string; links: ShellLink[] }
export type FooterData = {
  columns: FooterColumn[]
  tagline: string
  email: string
  copyright: string
  bottomLinks: ShellLink[]
  social: { platform: string; href: string }[]
}
export type Shell = { nav: NavItem[]; actions: ShellActions; footer: FooterData }

type Source = NonNullable<NonNullable<NonNullable<Header['navItems']>[number]['groups']>[number]['source']>

/** Used only when the CMS cannot be read (CI builds without a database). */
const FALLBACK_ACTIONS: ShellActions = {
  primary: { label: 'Sign up for beta', href: '/get-started' },
  secondary: { label: 'Book a demo', href: '/contact?intent=demo' },
}

const SOCIAL_LABEL: Record<string, string> = {
  linkedin: 'LinkedIn',
  twitter: 'X',
  github: 'GitHub',
  youtube: 'YouTube',
  facebook: 'Facebook',
  instagram: 'Instagram',
}

const link = (label?: string | null, href?: string | null): ShellLink | null =>
  label?.trim() && href?.trim() ? { label: label.trim(), href: href.trim() } : null

/** Reads each automatic source once, however many groups use it. */
function autoLinks() {
  const cache = new Map<Source, Promise<NavLink[]>>()
  const load = async (source: Source): Promise<NavLink[]> => {
    switch (source) {
      case 'capabilities':
        return (await getCapabilities()).map((c) => ({
          label: c.name,
          href: `/platform/${c.slug}`,
          text: c.summary,
          icon: c.icon as IconName,
        }))
      case 'solutions':
        return (await getSolutions()).map((s) => ({
          label: s.name,
          href: `/solutions/${s.slug}`,
          text: s.gets,
          icon: s.icon as IconName,
        }))
      case 'useCases':
        return (await getUseCases()).map((u) => ({
          label: u.shortName || u.name,
          href: `/use-cases/${u.slug}`,
          icon: (u.designIcon ?? undefined) as IconName | undefined,
        }))
      case 'resourceTypes': {
        // Only types with at least one published item, so the menu never
        // links to an empty list.
        const [all, types] = await Promise.all([getResources(), getResourceTypes()])
        const used = new Set(all.map((r) => r.type))
        return RESOURCE_TYPE_ORDER.filter((t) => used.has(t)).map((t) => ({
          label: types[t].label,
          href: `/resources/${t}`,
          text: types[t].lead,
          icon: types[t].icon,
        }))
      }
      default:
        return []
    }
  }
  return (source: Source | null | undefined): Promise<NavLink[]> => {
    if (!source || source === 'manual') return Promise.resolve([])
    if (!cache.has(source)) cache.set(source, load(source))
    return cache.get(source)!
  }
}

type TypedLink = {
  label: string
  href: string
  text?: string | null
  icon?: string | null
  beforeAuto?: boolean | null
}

/** Typed links before the automatic ones (when ticked), then the rest. */
function merge(typed: TypedLink[] | null | undefined, auto: NavLink[]): NavLink[] {
  const toLink = (l: TypedLink): NavLink => ({
    label: l.label,
    href: l.href,
    text: l.text || undefined,
    icon: (l.icon || undefined) as IconName | undefined,
  })
  const rows = typed ?? []
  return [
    ...rows.filter((l) => l.beforeAuto).map(toLink),
    ...auto,
    ...rows.filter((l) => !l.beforeAuto).map(toLink),
  ]
}

async function buildNav(header: Header, auto: ReturnType<typeof autoLinks>): Promise<NavItem[]> {
  const items = await Promise.all(
    (header.navItems ?? []).map(async (item): Promise<NavItem | null> => {
      const groups = await Promise.all(
        (item.groups ?? []).map(async (g) => ({
          title: g.title,
          links: merge(g.links, await auto(g.source)),
        })),
      )
      const menu = groups.filter((g) => g.links.length > 0)
      if (menu.length === 0) {
        // An item with no groups is a plain link; without a link it is skipped.
        return item.href ? { label: item.label, href: item.href } : null
      }
      const f = item.feature
      return {
        label: item.label,
        menu,
        feature:
          f?.title && f.href
            ? { eyebrow: f.eyebrow ?? '', title: f.title, href: f.href, linkLabel: f.linkLabel || 'Read more' }
            : undefined,
        overview: link(item.overview?.label, item.overview?.href) ?? undefined,
      }
    }),
  )
  return items.filter((i): i is NavItem => i !== null)
}

function buildActions(header: Header): ShellActions {
  return {
    primary: link(header.primaryCtaText, header.primaryCtaHref) ?? FALLBACK_ACTIONS.primary,
    secondary: link(header.loginText, header.loginHref),
  }
}

async function buildFooter(footer: Footer, auto: ReturnType<typeof autoLinks>): Promise<FooterData> {
  const columns = await Promise.all(
    (footer.columns ?? []).map(async (c) => ({
      title: c.title,
      links: merge(c.links, await auto(c.source)).map(({ label, href }) => ({ label, href })),
    })),
  )
  return {
    columns: columns.filter((c) => c.links.length > 0),
    tagline: footer.description ?? '',
    email: footer.contactEmail ?? '',
    copyright: footer.copyrightText ?? '',
    bottomLinks: (footer.bottomLinks ?? []).map((l) => ({ label: l.label, href: l.href })),
    social: (footer.socialLinks ?? [])
      .filter((s) => /^https:\/\//.test(s.href))
      .map((s) => ({ platform: SOCIAL_LABEL[s.platform] ?? s.platform, href: s.href })),
  }
}

/** The header and footer for the root layout. */
export async function getShell(): Promise<Shell> {
  try {
    const [header, footer] = await Promise.all([
      getCachedGlobal('header', 0)(),
      getCachedGlobal('footer', 0)(),
    ])
    const auto = autoLinks()
    const [nav, footerData] = await Promise.all([buildNav(header, auto), buildFooter(footer, auto)])
    return { nav, actions: buildActions(header), footer: footerData }
  } catch (error) {
    rethrowRenderError(error)
    console.error('Header and footer fetch failed:', error)
    return {
      nav: [],
      actions: FALLBACK_ACTIONS,
      footer: { columns: [], tagline: '', email: '', copyright: '', bottomLinks: [], social: [] },
    }
  }
}

/** The header's two buttons, which page heroes and closings reuse. */
export async function getShellActions(): Promise<ShellActions> {
  try {
    return buildActions(await getCachedGlobal('header', 0)())
  } catch (error) {
    rethrowRenderError(error)
    return FALLBACK_ACTIONS
  }
}
