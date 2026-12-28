import Link from 'next/link'
import type { ReactNode } from 'react'

import type { IconName } from '@/design-system/icons'
import type { Capability, Media as MediaDoc, Module } from '@/payload-types'
import { Media } from '@/components/Media'

import { Cta } from './Cta'
import { Icon } from './Icon'
import { getShellActions } from '@/lib/v2/shell'
import { getSiteText } from '@/lib/v2/site'
import { Steps } from './Steps'

// Shared v2 page sections, ported from v2/src/components/sections.tsx and
// blocks.tsx. They take Payload documents instead of v2's content files.

const FALLBACK_ICON: IconName = 'grid'

/** Inner-page hero: a grain field with the stepped columns on the lit side. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  art = true,
  aside,
}: {
  eyebrow: string
  title: string
  lead?: string | null
  children?: ReactNode
  art?: boolean
  /** Page-specific content on the lit side, in place of the stepped columns. */
  aside?: ReactNode
}) {
  return (
    <section className={`ws-pagehero ws-field ws-field--section${aside ? ' ws-pagehero--aside' : ''}`}>
      <div className="ws-wrap ws-pagehero__inner">
        <div className="ws-pagehero__text">
          <p className="ws-eyebrow ws-eyebrow--on-dark">{eyebrow}</p>
          <h1 className="ws-h1">{title}</h1>
          {lead && <p className="ws-lead">{lead}</p>}
          {children && <div className="ws-actions">{children}</div>}
        </div>
        {aside && <div className="ws-pagehero__aside">{aside}</div>}
      </div>
      {art && !aside && (
        <div className="ws-pagehero__art">
          <Steps data-art="" />
        </div>
      )}
    </section>
  )
}

/** The header's two buttons (Settings → Header → Buttons), sized for a hero. */
export async function HeroActions({ surface = 'dark' }: { surface?: 'dark' | 'light' }) {
  const { primary, secondary } = await getShellActions()
  return (
    <>
      <Cta href={primary.href} kind={surface === 'dark' ? 'light' : 'primary'}>
        {primary.label}
      </Cta>
      {secondary && (
        <Cta href={secondary.href} kind={surface === 'dark' ? 'outline-light' : 'secondary'}>
          {secondary.label}
        </Cta>
      )}
    </>
  )
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="ws-crumbs ws-wrap" aria-label="Breadcrumb">
      <ol>
        {items.map((c) => (
          <li key={c.label}>
            {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

type PointRow = {
  id?: string | null
  eyebrow?: string | null
  title: string
  text?: string | null
  points?: { id?: string | null; text: string }[] | null
  image?: number | MediaDoc | null
}

/** Alternating topic rows: heading and text beside a check list or screenshot. */
export function PointRows({ items }: { items: PointRow[] }) {
  return (
    <ol className="ws-rows">
      {items.map((s) => (
        <li key={s.id ?? s.title} className="ws-row">
          <div className="ws-head">
            {s.eyebrow && <p className="ws-eyebrow">{s.eyebrow}</p>}
            <h2 className="ws-h2">{s.title}</h2>
            {s.text && <p className="ws-lead">{s.text}</p>}
          </div>
          <div className="ws-shot">
            {(s.points ?? []).length > 0 && (
              <ul className="ws-checks">
                {(s.points ?? []).map((p) => (
                  <li key={p.id ?? p.text}>
                    <Icon name="check" size={20} />
                    {p.text}
                  </li>
                ))}
              </ul>
            )}
            {s.image && typeof s.image === 'object' && <Media resource={s.image} />}
          </div>
        </li>
      ))}
    </ol>
  )
}

/**
 * Chosen modules as rows: icon and name, what it does, up to three
 * highlights. Rows instead of equal cards, so the list reads like the
 * platform's own index (ModuleIndex) rather than a grid of tiles.
 */
export function ModuleTiles({ items, headingLevel = 3 }: { items: Module[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3'
  return (
    <ul className="ws-irows">
      {items.map((m) => {
        const short = m.shortName || m.name
        return (
          <li key={m.slug}>
            <Link className="ws-irow" href={`/platform/${m.slug}`}>
              <Icon name={m.designIcon ?? FALLBACK_ICON} size={24} className="ws-irow__icon" />
              <div className="ws-irow__name">
                <H className="ws-h4">{short}</H>
              </div>
              <div className="ws-irow__body">
                <p className="ws-small">{m.lead || m.shortDescription}</p>
                {m.highlights && m.highlights.length > 0 && (
                  <span className="ws-irow__tags">
                    {m.highlights.slice(0, 3).map((h) => (
                      <span key={h.id ?? h.text} className="rv-tag rv-tag--s">
                        {h.text}
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <Icon name="arrow-right" size={16} className="ws-irow__go" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** The first sentence of a lead, for one-line rows. */
const firstSentence = (text?: string | null): string => (text ?? '').split(/(?<=\.)\s/)[0]?.trim() ?? ''

/**
 * Every module, grouped under its capability: the capability names the row,
 * its modules are a list of links beside it. Used where the whole platform is
 * listed, so the Capability > Module hierarchy is visible at a glance.
 */
export function ModuleIndex({
  groups,
  heading = 'h3',
}: {
  groups: { capability: Capability; modules: Module[] }[]
  heading?: 'h2' | 'h3'
}) {
  const H = heading
  return (
    <div className="ws-modlist">
      {groups.map(({ capability: c, modules }) => (
        <section key={c.slug} className="ws-modlist__row" aria-labelledby={`cap-${c.slug}`}>
          <div className="ws-modlist__cap">
            <Icon name={c.icon} size={24} />
            <H id={`cap-${c.slug}`} className="ws-h3">
              <Link href={`/platform/${c.slug}`}>{c.name}</Link>
              {c.status === 'beta' && <span className="rv-tag rv-tag--s rv-tag--ai">Beta</span>}
            </H>
            <p className="ws-small">{c.summary}</p>
          </div>
          <ul className="ws-modlist__mods">
            {modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/platform/${m.slug}`}>
                  <Icon name={m.designIcon ?? c.icon} size={20} />
                  <span className="ws-modlist__name">{m.shortName || m.name}</span>
                  <span className="ws-modlist__text">{firstSentence(m.lead) || m.shortDescription}</span>
                  <Icon name="arrow-right" size={16} />
                </Link>
              </li>
            ))}
            {/* A capability with no modules of its own (Whiteboard) still gets its row. */}
            {modules.length === 0 && (
              <li>
                <Link href={`/platform/${c.slug}`}>
                  <Icon name={c.icon} size={20} />
                  <span className="ws-modlist__name">{c.name}</span>
                  <span className="ws-modlist__text">{firstSentence(c.lead)}</span>
                  <Icon name="arrow-right" size={16} />
                </Link>
              </li>
            )}
          </ul>
        </section>
      ))}
    </div>
  )
}

/**
 * The capabilities as a numbered index, in platform order: number, name,
 * one-line summary. Same row pattern as ModuleTiles.
 */
export function CapabilityTiles({ items, headingLevel = 3 }: { items: Capability[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3'
  return (
    <ol className="ws-irows ws-irows--numbered">
      {items.map((c, i) => (
        <li key={c.slug}>
          <Link className="ws-irow" href={`/platform/${c.slug}`}>
            <span className="ws-irow__n" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="ws-irow__name">
              <Icon name={c.icon} size={20} className="ws-irow__icon" />
              <H className="ws-h4">{c.name}</H>
              {c.status === 'beta' && <span className="rv-tag rv-tag--s rv-tag--ai">Beta</span>}
            </div>
            <div className="ws-irow__body">
              <p className="ws-small">{c.summary}</p>
            </div>
            <Icon name="arrow-right" size={16} className="ws-irow__go" />
          </Link>
        </li>
      ))}
    </ol>
  )
}

/**
 * The closing on collection pages. Each page type uses its own variant so
 * the end of a page doesn't repeat the end of the last one:
 * - cover: the dark field with the early-access steps (solutions, use cases).
 * - band: a light band with the steps in a row (modules).
 * - strip: one dark row, heading and actions only (capabilities).
 * A heading or text the page sets wins; otherwise both come from
 * Settings → Site settings → Closing, as do the steps.
 */
export async function Closing({
  title: pageTitle,
  lead: pageLead,
  variant = 'cover',
}: {
  title?: string | null
  lead?: string | null
  variant?: 'cover' | 'band' | 'strip'
}) {
  const { closing } = await getSiteText()
  const title = pageTitle?.trim() || closing.title
  const lead = pageLead?.trim() || closing.lead
  const offer = closing.steps
  if (variant === 'band') {
    return (
      <section className="ws-section ws-endband" aria-labelledby="closing-title">
        <div className="ws-wrap">
          <div className="ws-endband__head">
            <div className="ws-head">
              <h2 id="closing-title" className="ws-h2">
                {title}
              </h2>
              <p className="ws-lead">{lead}</p>
            </div>
            <div className="ws-actions">
              <HeroActions surface="light" />
            </div>
          </div>
          <ol className="ws-endband__steps">
            {offer.map((o, i) => (
              <li key={o}>
                <span className="ws-endband__n">{String(i + 1).padStart(2, '0')}</span>
                {o}
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }
  if (variant === 'strip') {
    return (
      <section className="ws-endstrip ws-field ws-field--section" aria-labelledby="closing-title">
        <div className="ws-wrap ws-endstrip__inner">
          <div>
            <h2 id="closing-title" className="ws-h2">
              {title}
            </h2>
            <p className="ws-lead">{lead}</p>
          </div>
          <div className="ws-actions">
            <HeroActions />
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="ws-closing ws-field ws-field--cover" aria-labelledby="closing-title">
      <div className="ws-wrap ws-closing__inner">
        <div>
          <h2 id="closing-title" className="ws-h1">
            {title}
          </h2>
          <p className="ws-lead">{lead}</p>
          <div className="ws-actions">
            <HeroActions />
          </div>
        </div>
        <ol className="ws-closing__offer">
          {offer.map((o, i) => (
            <li key={o}>
              <span className="ws-closing__n">{i + 1}</span>
              {o}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
