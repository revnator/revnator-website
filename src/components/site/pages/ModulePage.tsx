import Link from 'next/link'

import type { Capability, Module } from '@/payload-types'
import type { DocGuide } from '@/lib/v2/pages'
import { Media } from '@/components/Media'

import { Icon } from '../Icon'
import { CapabilityTiles, Closing, Crumbs, HeroActions, ModuleTiles, PageHero } from '../sections'

type Props = {
  module: Module
  /** Other published modules in the same capability. */
  siblings: Module[]
  /** Used when the capability has no other modules. */
  otherCapabilities: Capability[]
  guides: DocGuide[]
}

/** /platform/<module>: level 2 of Capability > Module > Feature. */
export function ModulePage({ module: m, siblings, otherCapabilities, guides }: Props) {
  const cap = typeof m.capability === 'object' && m.capability ? m.capability : null
  const short = m.shortName || m.name
  const highlights = m.highlights ?? []
  const sections = m.sections ?? []
  const compare = m.compare ?? []
  const facts = m.facts ?? []

  const crumbs = [
    { label: 'Platform', href: '/platform' },
    ...(cap ? [{ label: cap.name, href: `/platform/${cap.slug}` }] : []),
    { label: short },
  ]
  const eyebrow = cap ? `${cap.name}${cap.status === 'beta' ? ' · Beta' : ''}` : 'Module'

  return (
    <main>
      <Crumbs items={crumbs} />
      <PageHero eyebrow={eyebrow} title={m.pageTitle || m.heroHeading || m.name} lead={m.lead || m.heroDescription}>
        <HeroActions />
      </PageHero>

      {highlights.length > 0 && (
        <div className="ws-highlights">
          <ul className="ws-wrap" aria-label={`${short} at a glance`}>
            {highlights.map((h) => (
              <li key={h.id ?? h.text}>
                <Icon name="check" size={16} />
                {h.text}
              </li>
            ))}
          </ul>
        </div>
      )}

      {sections.length > 0 && (
        <section className="ws-section" aria-label={`What ${short.toLowerCase()} does`}>
          <div className="ws-wrap">
            <ol className="ws-rows">
              {sections.map((s) => (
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
          </div>
        </section>
      )}

      {(compare.length > 0 || facts.length > 0) && (
        <section className="ws-section ws-section--sunken" aria-labelledby="why-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <p className="ws-eyebrow">Why Revnator</p>
              <h2 id="why-title" className="ws-h2">
                How it compares
              </h2>
            </div>
            {compare.length > 0 && (
              <ul className="ws-cells ws-cols-3 ws-vs">
                {compare.map((c) => (
                  <li key={c.id ?? c.vs}>
                    <p className="ws-vs__label">Compared with</p>
                    <h3 className="ws-h4">{c.vs}</h3>
                    <p className="ws-small">{c.text}</p>
                  </li>
                ))}
              </ul>
            )}
            {facts.length > 0 && (
              <dl className="ws-cells ws-cols-3 ws-figures">
                {facts.map((f) => (
                  <div key={f.id ?? f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="ws-section" aria-labelledby="docs-title">
          <div className="ws-wrap ws-split">
            <div className="ws-head">
              <p className="ws-eyebrow">Documentation</p>
              <h2 id="docs-title" className="ws-h2">
                Set it up
              </h2>
              <p className="ws-lead">Step-by-step guides from the product documentation.</p>
            </div>
            <ul className="ws-doclinks">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href}>
                    <span className="ws-doclinks__section">{g.section}</span>
                    <span className="ws-doclinks__title">{g.title}</span>
                    <Icon name="arrow-right" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {(siblings.length > 0 || otherCapabilities.length > 0) && (
        <section className="ws-section ws-section--sunken" aria-labelledby="more-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <p className="ws-eyebrow">Same data model</p>
              <h2 id="more-title" className="ws-h2">
                {siblings.length && cap ? `More in ${cap.name.toLowerCase()}` : 'Works with the other capabilities'}
              </h2>
            </div>
            {siblings.length ? (
              <ModuleTiles items={siblings.slice(0, 3)} />
            ) : (
              <CapabilityTiles items={otherCapabilities.slice(0, 3)} />
            )}
          </div>
        </section>
      )}

      <Closing />
    </main>
  )
}
