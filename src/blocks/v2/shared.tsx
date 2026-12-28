import Link from 'next/link'
import type { ReactNode } from 'react'

import type { IconName } from '@/design-system/icons'

import { Cta } from '@/components/site/Cta'
import { Icon } from '@/components/site/Icon'

// Shared pieces for the v2 page blocks: the section wrapper, the section
// heading, links and buttons. Every block component in this folder uses them,
// so spacing and heading levels stay consistent across pages.

export type HeadData = {
  eyebrow?: string | null
  title?: string | null
  lead?: string | null
  layout?: ('stacked' | 'split') | null
  link?: { label?: string | null; href?: string | null } | null
}

export type SettingsData = {
  background?: ('default' | 'sunken') | null
  anchor?: string | null
} | null

/** What the renderer passes to every block besides its own fields. */
export type BlockContext = {
  /** Unique per block, for aria-labelledby. */
  id: string
  /** True for the first block on the page: its heading becomes the h1. */
  first: boolean
}

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//')

/** Next.js Link for paths on this site, a plain anchor for anything else. */
export function SmartLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  return isInternal(href) ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className="ws-more">
      {children} <Icon name="arrow-right" size={16} />
    </SmartLink>
  )
}

type Action = { label: string; href: string; style?: ('primary' | 'outline') | null; id?: string | null }

/** Up to two buttons. `onDark` picks the light variants for grain fields. */
export function Actions({ actions, onDark }: { actions?: Action[] | null; onDark?: boolean }) {
  if (!actions?.length) return null
  return (
    <div className="ws-actions">
      {actions.map((a) => {
        const outline = a.style === 'outline'
        const kind = onDark ? (outline ? 'outline-light' : 'light') : outline ? 'secondary' : 'primary'
        return (
          <Cta key={a.id ?? a.href} href={a.href} kind={kind}>
            {a.label}
          </Cta>
        )
      })}
    </div>
  )
}

/** A section with the white or grey background and an optional anchor. */
export function Section({
  settings,
  labelledBy,
  className,
  wrapClassName,
  children,
}: {
  settings?: SettingsData
  labelledBy?: string
  className?: string
  wrapClassName?: string
  children: ReactNode
}) {
  const cls = ['ws-section', settings?.background === 'sunken' && 'ws-section--sunken', className]
    .filter(Boolean)
    .join(' ')
  return (
    <section id={settings?.anchor || undefined} className={cls} aria-labelledby={labelledBy}>
      <div className={wrapClassName ? `ws-wrap ${wrapClassName}` : 'ws-wrap'}>{children}</div>
    </section>
  )
}

export const hasHead = (head?: HeadData | null) => Boolean(head?.eyebrow || head?.title || head?.lead)

/**
 * The heading level for items inside a section: one below the section title
 * that actually rendered (h1 on the first block, h2 after it), or h2 when the
 * section has no title.
 */
export function itemHeading(head: HeadData | null | undefined, ctx: BlockContext): 'h2' | 'h3' {
  if (!head?.title) return 'h2'
  return ctx.first ? 'h2' : 'h3'
}

/** The section title. The first block on a page gets the h1. */
export function Title({ id, first, children }: { id: string; first: boolean; children: ReactNode }) {
  return first ? (
    <h1 id={id} className="ws-h1">
      {children}
    </h1>
  ) : (
    <h2 id={id} className="ws-h2">
      {children}
    </h2>
  )
}

/**
 * Eyebrow, title, lead and link. `split` puts the lead beside the title on
 * wide screens; blocks with one piece of side content (a table, a list) use
 * `Split` instead and render this stacked.
 */
export function Head({
  head,
  ctx,
  split,
  center,
}: {
  head?: HeadData | null
  ctx: BlockContext
  split?: boolean
  center?: boolean
}) {
  if (!hasHead(head) || !head) return null
  const titleId = `${ctx.id}-title`
  const link = head.link?.href && head.link.label ? <MoreLink href={head.link.href}>{head.link.label}</MoreLink> : null
  const useSplit = (split ?? head.layout === 'split') && Boolean(head.lead || link)

  if (useSplit) {
    return (
      <div className="ws-head ws-head--split">
        <div className="ws-head">
          {head.eyebrow && <p className="ws-eyebrow">{head.eyebrow}</p>}
          {head.title && (
            <Title id={titleId} first={ctx.first}>
              {head.title}
            </Title>
          )}
          {head.lead && link}
        </div>
        {head.lead ? <p className="ws-lead">{head.lead}</p> : link}
      </div>
    )
  }

  return (
    <div className={center ? 'ws-head ws-head--center' : 'ws-head'}>
      {head.eyebrow && <p className="ws-eyebrow">{head.eyebrow}</p>}
      {head.title && (
        <Title id={titleId} first={ctx.first}>
          {head.title}
        </Title>
      )}
      {head.lead && <p className="ws-lead">{head.lead}</p>}
      {link}
    </div>
  )
}

/** Heading on the left, one piece of content on the right (stacked on small screens). */
export function Split({ head, ctx, children }: { head?: HeadData | null; ctx: BlockContext; children: ReactNode }) {
  if (!hasHead(head)) return <>{children}</>
  return (
    <div className="ws-split">
      <Head head={head} ctx={ctx} split={false} />
      {children}
    </div>
  )
}

/** Returns the heading id when there is a visible title, for aria-labelledby. */
export const labelId = (head: HeadData | null | undefined, ctx: BlockContext) =>
  head?.title ? `${ctx.id}-title` : undefined

export const icon = (name: string | null | undefined, fallback: IconName = 'grid'): IconName =>
  (name as IconName | null | undefined) || fallback

export const colsClass = (cols: string | null | undefined, fallback = 3) => {
  const n = Number(cols) || fallback
  return n >= 5 ? 'ws-agency-steps' : `ws-cols-${n}`
}
