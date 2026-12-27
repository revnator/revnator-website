import Link from 'next/link'

import type { Capability, Module, Solution } from '@/payload-types'
import { listText } from '@/lib/v2/data'

import { Icon } from '../Icon'
import { ProductView, type View } from '../ProductView'
import { CapabilityTiles, Closing, Crumbs, HeroActions, ModuleTiles, PageHero } from '../sections'

// Which illustrative product view sits next to "What your teams get".
const VIEW: Record<string, View> = {
  data: 'records',
  operations: 'sequence',
  analytics: 'workspace',
  intelligence: 'workspace',
  integration: 'records',
  whiteboard: 'sequence',
}

type Props = {
  capability: Capability
  modules: Module[]
  others: Capability[]
}

/** /platform/<capability>: level 1 of Capability > Module > Feature. */
export function CapabilityPage({ capability: c, modules, others }: Props) {
  const teams = (c.teams ?? []).filter((t): t is Solution => typeof t === 'object' && t !== null)
  const features = c.features ?? []
  const outcomes = c.outcomes ?? []

  return (
    <main>
      <Crumbs items={[{ label: 'Platform', href: '/platform' }, { label: c.name }]} />
      <PageHero eyebrow={c.status === 'beta' ? 'Capability · Beta' : 'Capability'} title={c.name} lead={c.lead}>
        <HeroActions />
      </PageHero>

      {features.length > 0 && (
        <section className="ws-section" aria-labelledby="feat-title">
          <div className="ws-wrap">
            <div className="ws-head ws-head--split">
              <div className="ws-head">
                <p className="ws-eyebrow">What it does</p>
                <h2 id="feat-title" className="ws-h2">
                  {c.summary}
                </h2>
              </div>
            </div>
            <ul className="ws-cells ws-cols-3 ws-features">
              {features.map((f) => {
                const mod = typeof f.module === 'object' && f.module ? f.module : null
                return (
                  <li key={f.id ?? f.name}>
                    <span className="ws-feature__icon">
                      <Icon name={f.icon ?? c.icon} size={24} />
                    </span>
                    <h3 className="ws-h4">{f.name}</h3>
                    <p className="ws-small">{f.text}</p>
                    {mod && (
                      <Link className="ws-more" href={`/platform/${mod.slug}`}>
                        {mod.shortName || mod.name} <Icon name="arrow-right" size={16} />
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      {(outcomes.length > 0 || teams.length > 0) && (
        <section className="ws-section ws-section--sunken" aria-labelledby="out-title">
          <div className="ws-wrap ws-split">
            <div className="ws-head">
              <p className="ws-eyebrow">What changes</p>
              <h2 id="out-title" className="ws-h2">
                What your teams get
              </h2>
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
              {teams.length > 0 && (
                <p className="ws-small">
                  Used by{' '}
                  {teams.map((t, i) => (
                    <span key={t.slug}>
                      {i > 0 && (i === teams.length - 1 ? ' and ' : ', ')}
                      <Link href={`/solutions/${t.slug}`}>{t.name.toLowerCase()}</Link>
                    </span>
                  ))}
                  .
                </p>
              )}
            </div>
            <div className="ws-shot">
              <ProductView view={VIEW[c.slug] ?? 'workspace'} />
            </div>
          </div>
        </section>
      )}

      {modules.length > 0 && (
        <section className="ws-section" aria-labelledby="mods-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <p className="ws-eyebrow">Modules</p>
              <h2 id="mods-title" className="ws-h2">
                {modules.length === 1
                  ? `The module in ${c.name.toLowerCase()}`
                  : `${listText(modules.map((m) => m.shortName || m.name))}`}
              </h2>
            </div>
            <ModuleTiles items={modules} />
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section
          className={`ws-section${modules.length ? ' ws-section--sunken' : ''}`}
          aria-labelledby="more-title"
        >
          <div className="ws-wrap">
            <div className="ws-head">
              <p className="ws-eyebrow">Same data model</p>
              <h2 id="more-title" className="ws-h2">
                Works with the other capabilities
              </h2>
            </div>
            <CapabilityTiles items={others} />
          </div>
        </section>
      )}

      <Closing />
    </main>
  )
}
