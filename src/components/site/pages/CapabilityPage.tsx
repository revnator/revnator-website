import Link from 'next/link'

import type { Capability, Module, Solution } from '@/payload-types'

import { Icon } from '../Icon'
import { Illustration, shotFor } from '../Illustration'
import { Closing, Crumbs, HeroActions, PageHero } from '../sections'

type Props = {
  capability: Capability
  modules: Module[]
  others: Capability[]
}

type Feature = NonNullable<Capability['features']>[number]

const moduleId = (f: Feature): number | null =>
  typeof f.module === 'object' && f.module ? f.module.id : (f.module ?? null)

/**
 * /platform/<capability>: level 1 of Capability > Module > Feature.
 * Its own structure: the hero indexes the modules, the body groups features
 * under the module that delivers them (each with its screen), then outcomes
 * and a compact list of the other capabilities.
 */
export function CapabilityPage({ capability: c, modules, others }: Props): React.ReactElement {
  const teams = (c.teams ?? []).filter((t): t is Solution => typeof t === 'object' && t !== null)
  const features = c.features ?? []
  const outcomes = c.outcomes ?? []
  const ids = new Set(modules.map((m) => m.id))
  const groups = modules.map((m) => ({ module: m, features: features.filter((f) => moduleId(f) === m.id) }))
  const loose = features.filter((f) => {
    const id = moduleId(f)
    return id === null || !ids.has(id)
  })

  const index =
    modules.length > 0 ? (
      <div className="ws-modindex">
        <p className="ws-modindex__label">
          {modules.length === 1 ? 'The module' : `${modules.length} modules`} in {c.name.toLowerCase()}
        </p>
        <ul>
          {modules.map((m) => (
            <li key={m.slug}>
              <Link href={`/platform/${m.slug}`}>
                <Icon name={m.designIcon ?? c.icon} size={20} />
                <span>{m.shortName || m.name}</span>
                <Icon name="arrow-right" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ) : undefined

  return (
    <>
      <Crumbs items={[{ label: 'Platform', href: '/platform' }, { label: c.name }]} />
      <PageHero eyebrow={c.status === 'beta' ? 'Capability · Beta' : 'Capability'} title={c.name} lead={c.lead} aside={index}>
        <HeroActions />
      </PageHero>

      {features.length > 0 && (
        <section className="ws-section" aria-labelledby="feat-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <h2 id="feat-title" className="ws-h2">
                {c.summary}
              </h2>
            </div>
            {/* Features that span every module sit under the heading as the
                capability's common ground, not as a short row after the modules. */}
            {groups.length > 0 && loose.length > 0 && (
              <div className="ws-capcommon">
                <h3 className="ws-capcommon__label">Across every {c.name.toLowerCase()} module</h3>
                <FeatureList items={loose} fallback={c.icon} columns />
              </div>
            )}
            <div className="ws-capgroups">
              {groups.map(({ module: m, features: fs }) => (
                <article key={m.slug} className="ws-capgroup" aria-labelledby={`grp-${m.slug}`}>
                  <div className="ws-capgroup__text">
                    <h3 id={`grp-${m.slug}`} className="ws-h3">
                      <Link href={`/platform/${m.slug}`}>{m.shortName || m.name}</Link>
                    </h3>
                    {(m.lead || m.shortDescription) && <p className="ws-body">{m.lead || m.shortDescription}</p>}
                    {fs.length > 0 && <FeatureList items={fs} fallback={c.icon} repeats={[m.name, m.shortName]} />}
                    <Link className="ws-more" href={`/platform/${m.slug}`}>
                      Explore {(m.shortName || m.name).toLowerCase()} <Icon name="arrow-right" size={16} />
                    </Link>
                  </div>
                  <Illustration shot={shotFor('module', m.slug)} screenshot={m.screenshot} caption={m.screenshotCaption} />
                </article>
              ))}
              {!groups.length && loose.length > 0 && (
                <article className="ws-capgroup ws-capgroup--loose" aria-labelledby="grp-across">
                  <div className="ws-capgroup__text">
                    <h3 id="grp-across" className="ws-h3">
                      {`In ${c.name.toLowerCase()}`}
                    </h3>
                    <FeatureList items={loose} fallback={c.icon} columns />
                  </div>
                  <Illustration shot={shotFor('capability', c.slug)} />
                </article>
              )}
            </div>
          </div>
        </section>
      )}

      {(outcomes.length > 0 || teams.length > 0 || others.length > 0) && (
        <section className="ws-section ws-section--sunken ws-capend" aria-labelledby="out-title">
          <div className="ws-wrap ws-split">
            <div className="ws-head">
              <h2 id="out-title" className="ws-h2">
                What your teams get
              </h2>
              {teams.length > 0 && (
                <ul className="ws-teamlinks" aria-label="Used by">
                  {teams.map((t) => (
                    <li key={t.slug}>
                      <Link href={`/solutions/${t.slug}`}>
                        <Icon name={t.icon} size={16} />
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {outcomes.length > 0 && (
              <ul className="ws-checks">
                {outcomes.map((o) => (
                  <li key={o.id ?? o.text}>
                    <Icon name="check" size={20} />
                    {o.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* The neighbours close the same band, so the page ends in one sunken
              section and the dark strip, not three thin bands. */}
          {others.length > 0 && (
            <nav className="ws-related ws-wrap" aria-label="Other capabilities">
              <div className="ws-related__group">
                <p className="ws-related__label">The other capabilities, on the same records</p>
                <ul>
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/platform/${o.slug}`}>
                        <Icon name={o.icon} size={16} />
                        {o.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          )}
        </section>
      )}

      <Closing
        variant="strip"
        title={`Put ${c.name.toLowerCase()} on one platform`}
        lead="Sign up for the beta. We map your revenue process and set up your workspace with you."
      />
    </>
  )
}

function FeatureList({
  items,
  fallback,
  columns,
  repeats = [],
}: {
  items: Feature[]
  fallback: Capability['icon']
  columns?: boolean
  /** Names already shown as the group heading; a feature with one of them shows its text only. */
  repeats?: (string | null | undefined)[]
}) {
  const same = (name: string) => repeats.some((r) => r && r.toLowerCase() === name.toLowerCase())
  return (
    <ul className={`ws-featlist${columns ? ' ws-featlist--cols' : ''}`}>
      {items.map((f) => (
        <li key={f.id ?? f.name}>
          <Icon name={f.icon ?? fallback} size={20} />
          <div>
            {!same(f.name) && <h4 className="ws-h4">{f.name}</h4>}
            <p className="ws-small">{f.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
