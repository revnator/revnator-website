import Link from 'next/link'

import { fill, pageText } from '@/lib/v2/pageText'
import type { Capability, Module } from '@/payload-types'
import type { DocGuide } from '@/lib/v2/pages'
import { Media } from '@/components/Media'
import { Icon } from '../Icon'
import { Illustration, shotFor } from '../Illustration'
import { ModuleFlow } from '../flow/ModuleFlow'
import { Closing, Crumbs, HeroActions } from '../sections'

type Props = {
  module: Module
  /** Other published modules in the same capability. */
  siblings: Module[]
  /** Used when the capability has no other modules. */
  otherCapabilities: Capability[]
  guides: DocGuide[]
}

/**
 * /platform/<module>: level 2 of Capability > Module > Feature.
 * Its own structure: a light hero with the module's screen, the flow it sits
 * in, numbered features, then the shorter comparison and set-up sections at a
 * tighter spacing, a compact list of neighbours and a light closing.
 */
export function ModulePage({ module: m, siblings, otherCapabilities, guides }: Props): React.ReactElement {
  const cap = typeof m.capability === 'object' && m.capability ? m.capability : null
  const short = m.shortName || m.name
  const t = pageText('module', m.pageText, { name: short, capability: cap?.name ?? '' })
  const highlights = m.highlights ?? []
  const sections = m.sections ?? []
  const compare = m.compare ?? []
  // When every guide sits in one docs section, the per-row section label only repeats itself.
  const oneSection = guides.length > 0 && guides.every((g) => g.section === guides[0].section)

  const crumbs = [
    { label: 'Platform', href: '/platform' },
    ...(cap ? [{ label: cap.name, href: `/platform/${cap.slug}` }] : []),
    { label: short },
  ]

  return (
    <>
      <Crumbs items={crumbs} />
      <section className="ws-modhero" aria-labelledby="mod-title">
        <div className="ws-wrap ws-modhero__inner">
          <div className="ws-modhero__text">
            {cap && (
              <p className="ws-eyebrow">
                {cap.name}
                {cap.status === 'beta' ? ' · Beta' : ''}
              </p>
            )}
            <h1 id="mod-title" className="ws-h1">
              {m.pageTitle || m.heroHeading || m.name}
            </h1>
            {(m.lead || m.heroDescription) && <p className="ws-lead">{m.lead || m.heroDescription}</p>}
            {highlights.length > 0 && (
              <ul className="ws-checks ws-checks--s" aria-label={`${short} at a glance`}>
                {highlights.map((h) => (
                  <li key={h.id ?? h.text}>
                    <Icon name="check" size={16} />
                    {h.text}
                  </li>
                ))}
              </ul>
            )}
            <div className="ws-actions">
              <HeroActions surface="light" />
            </div>
          </div>
          <Illustration
            className="ws-modhero__shot"
            shot={shotFor('module', m.slug)}
            screenshot={m.screenshot}
            caption={m.screenshotCaption}
          />
        </div>
      </section>

      <ModuleFlow module={m} title={t.flowTitle} captionOne={t.flowCaptionOne} captionMany={t.flowCaptionMany} />

      {sections.length > 0 && (
        <section className="ws-section ws-section--sunken" aria-labelledby="feats-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <h2 id="feats-title" className="ws-h2">
                {t.featuresTitle}
              </h2>
            </div>
            <ol className="ws-feats">
              {sections.map((s, i) => (
                <li key={s.id ?? s.title} className="ws-feat">
                  <span className="ws-feat__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="ws-feat__text">
                    <h3 className="ws-h3">{s.title}</h3>
                    {s.text && <p className="ws-body">{s.text}</p>}
                  </div>
                  {((s.points ?? []).length > 0 || (s.image && typeof s.image === 'object')) && (
                    <div className="ws-feat__more">
                      {(s.points ?? []).length > 0 && (
                        <ul className="ws-checks ws-checks--s">
                          {(s.points ?? []).map((p) => (
                            <li key={p.id ?? p.text}>
                              <Icon name="check" size={16} />
                              {p.text}
                            </li>
                          ))}
                        </ul>
                      )}
                      {s.image && typeof s.image === 'object' && <Media resource={s.image} />}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {compare.length > 0 && (
        <section className="ws-section ws-section--s" aria-labelledby="why-title">
          <div className="ws-wrap ws-split">
            <div className="ws-head">
              <h2 id="why-title" className="ws-h2">
                {t.compareTitle}
              </h2>
            </div>
            <dl className="ws-replaces">
              {compare.map((c) => (
                <div key={c.id ?? c.vs}>
                  <dt>{fill(t.compareLabel, { vs: c.vs.replace(/^(A|An|The) /, (w) => w.toLowerCase()) })}</dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="ws-section ws-section--s" aria-labelledby="docs-title">
          <div className="ws-wrap ws-split">
            <div className="ws-head">
              <h2 id="docs-title" className="ws-h2">
                {t.docsTitle}
              </h2>
              <p className="ws-lead">{t.docsLead}</p>
            </div>
            <ul className={`ws-doclinks${oneSection ? ' ws-doclinks--plain' : ''}`}>
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href}>
                    {!oneSection && <span className="ws-doclinks__section">{g.section}</span>}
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
        <nav className="ws-related ws-wrap" aria-label="Related">
          {siblings.length > 0 && cap && (
            <div className="ws-related__group">
              <p className="ws-related__label">{t.siblingsLabel}</p>
              <ul>
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/platform/${s.slug}`}>
                      {s.designIcon && <Icon name={s.designIcon} size={16} />}
                      {s.shortName || s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="ws-related__group">
            <p className="ws-related__label">{t.othersLabel}</p>
            <ul>
              {otherCapabilities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/platform/${c.slug}`}>
                    <Icon name={c.icon} size={16} />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <Closing variant="band" title={t.closingTitle} lead={t.closingLead} />
    </>
  )
}
