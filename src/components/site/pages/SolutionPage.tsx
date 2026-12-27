import Link from 'next/link'

import type { Solution } from '@/payload-types'
import { listText } from '@/lib/v2/data'

import { Icon } from '../Icon'
import { Closing, HeroActions, PageHero } from '../sections'

type Props = { solution: Solution; others: Solution[] }

/** /solutions/<team>: what one team gets from Revnator. */
export function SolutionPage({ solution: t, others }: Props) {
  const team = t.name.toLowerCase()
  const brings = (t.brings ?? []).map((b) => b.text.toLowerCase())
  const problems = t.problems ?? []
  const jobs = t.jobs ?? []

  return (
    <main>
      <PageHero eyebrow={`Solutions · ${t.name}`} title={t.gets} lead={t.lead}>
        <HeroActions />
      </PageHero>

      {problems.length > 0 && (
        <section className="ws-section" aria-labelledby="ba-title">
          <div className="ws-wrap ws-split">
            <div className="ws-head">
              <p className="ws-eyebrow">Before and after</p>
              <h2 id="ba-title" className="ws-h2">
                What changes for {team}
              </h2>
              {brings.length > 0 && (
                <p className="ws-lead">
                  {t.name} brings {listText(brings)} into Revnator. Every other team sees it on the same
                  record.
                </p>
              )}
            </div>
            <div
              className="ws-compare ws-compare--stack"
              role="region"
              aria-label={`Before and after Revnator for ${t.name}`}
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">Without Revnator</th>
                    <th scope="col" className="ws-compare__us">
                      With Revnator
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {problems.map((p) => (
                    <tr key={p.id ?? p.before}>
                      <td data-label="Without Revnator">
                        <Icon name="minus" size={16} className="ws-compare__no" />
                        {p.before}
                      </td>
                      <td className="ws-compare__us" data-label="With Revnator">
                        <Icon name="check" size={16} className="ws-compare__yes" />
                        {p.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {jobs.length > 0 && (
        <section className="ws-section ws-section--sunken" aria-labelledby="jobs-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <p className="ws-eyebrow">The work</p>
              <h2 id="jobs-title" className="ws-h2">
                {jobs.length === 4 ? 'Four jobs, one platform' : 'The jobs, on one platform'}
              </h2>
            </div>
            <ol className={`ws-cells ws-cols-${Math.min(Math.max(jobs.length, 2), 4)} ws-numbered`}>
              {jobs.map((j, i) => {
                const cap = typeof j.capability === 'object' && j.capability ? j.capability : null
                return (
                  <li key={j.id ?? j.name}>
                    <p className="ws-how__n">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="ws-h3">{j.name}</h3>
                    <p className="ws-body">{j.text}</p>
                    {cap && (
                      <Link className="ws-more" href={`/platform/${cap.slug}`}>
                        {cap.name} <Icon name="arrow-right" size={16} />
                      </Link>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="ws-section" aria-labelledby="other-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <p className="ws-eyebrow">One platform</p>
              <h2 id="other-title" className="ws-h2">
                The teams you work with use it too
              </h2>
            </div>
            <ul className="ws-cells ws-cols-3 ws-others">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/solutions/${o.slug}`} className="ws-team">
                    <span className="ws-team__icon">
                      <Icon name={o.icon} size={24} />
                    </span>
                    <span className="ws-team__role">{o.role}</span>
                    <h3 className="ws-h3">{o.name}</h3>
                    <p className="ws-small">{o.gets}</p>
                    <span className="ws-more">
                      For {o.name.toLowerCase()} <Icon name="arrow-right" size={16} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Closing />
    </main>
  )
}
