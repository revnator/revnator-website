import Link from 'next/link'
import type { ReactNode } from 'react'

import type { IconName } from '@/design-system/icons'
import type { Capability, Media as MediaDoc, Module } from '@/payload-types'
import { Media } from '@/components/Media'

import { Cta } from './Cta'
import { Icon } from './Icon'
import { links } from './shell'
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
}: {
  eyebrow: string
  title: string
  lead?: string | null
  children?: ReactNode
  art?: boolean
}) {
  return (
    <section className="ws-pagehero ws-field ws-field--section">
      <div className="ws-wrap ws-pagehero__inner">
        <div className="ws-pagehero__text">
          <p className="ws-eyebrow ws-eyebrow--on-dark">{eyebrow}</p>
          <h1 className="ws-h1">{title}</h1>
          {lead && <p className="ws-lead">{lead}</p>}
          {children && <div className="ws-actions">{children}</div>}
        </div>
      </div>
      {art && (
        <div className="ws-pagehero__art">
          <Steps data-art="" />
        </div>
      )}
    </section>
  )
}

export function HeroActions() {
  return (
    <>
      <Cta href={links.beta} kind="light">
        Sign up for beta
      </Cta>
      <Cta href={links.demo} kind="outline-light">
        Book a demo
      </Cta>
    </>
  )
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="ws-crumbs ws-wrap" aria-label="Breadcrumb">
      <ol>
        {items.map((c) => (
          <li key={c.label} aria-current={c.href ? undefined : 'page'}>
            {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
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

/** Cards for the modules inside a capability. */
export function ModuleTiles({ items, headingLevel = 3 }: { items: Module[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3'
  return (
    <ul className="ws-tiles">
      {items.map((m) => {
        const short = m.shortName || m.name
        return (
          <li key={m.slug}>
            <Link className="rv-tile ws-tile" href={`/platform/${m.slug}`}>
              <div className="rv-tile__panel">
                <span className="ws-tile__icon">
                  <Icon name={m.designIcon ?? FALLBACK_ICON} size={24} />
                </span>
                <H className="rv-tile__title">{short}</H>
                <p className="rv-tile__text">{m.lead || m.shortDescription}</p>
                {m.highlights && m.highlights.length > 0 && (
                  <ul className="rv-tile__tags">
                    {m.highlights.slice(0, 3).map((h) => (
                      <li key={h.id ?? h.text} className="rv-tag rv-tag--s">
                        {h.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="rv-tile__foot">
                <span>Explore {short.toLowerCase()}</span>
                <span className="rv-tile__go" aria-hidden="true">
                  <Icon name="arrow-right" size={16} />
                </span>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Cards for capabilities, in the same tile style as modules. */
export function CapabilityTiles({ items, headingLevel = 3 }: { items: Capability[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3'
  return (
    <ul className="ws-tiles">
      {items.map((c) => (
        <li key={c.slug}>
          <Link className="rv-tile ws-tile" href={`/platform/${c.slug}`}>
            <div className="rv-tile__panel">
              <span className="ws-tile__icon">
                <Icon name={c.icon} size={24} />
              </span>
              <H className="rv-tile__title">{c.name}</H>
              <p className="rv-tile__text">{c.summary}</p>
            </div>
            <div className="rv-tile__foot">
              <span>
                Explore {c.name.toLowerCase()}
                {c.status === 'beta' && <span className="rv-tag rv-tag--s rv-tag--ai ws-tile__beta">Beta</span>}
              </span>
              <span className="rv-tile__go" aria-hidden="true">
                <Icon name="arrow-right" size={16} />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/**
 * The closing band on collection pages (capabilities, modules, solutions,
 * use cases). Pages pass a title and lead that follow from what they said;
 * the early-access steps are the same everywhere because the offer is.
 */
export function Closing({
  title = 'Run your revenue on one platform',
  lead = 'Revnator is in early access. Sign up and we set up your workspace with you.',
}: {
  title?: string
  lead?: string
}) {
  const offer = [
    'Sign up for the beta',
    'A 30-minute call to map your revenue process',
    'Your workspace, set up with your own data',
  ]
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
