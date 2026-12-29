import Link from 'next/link'

import { pageText } from '@/lib/v2/pageText'
import type { Solution } from '@/payload-types'

import { Icon } from '../Icon'
import { Illustration, shotFor } from '../Illustration'
import { Closing, HeroActions, PageHero } from '../sections'

type Props = { solution: Solution; others: Solution[] }

/**
 * /solutions/<team>: what one team gets from Revnator.
 * Its own structure: the hero shows what the team brings into the shared
 * record, then the team's jobs as one connected track with its main screen,
 * the before and after, and a compact list of the other teams.
 */
export function SolutionPage({ solution: t, others }: Props): React.ReactElement {
  const team = t.name.toLowerCase()
  const x = pageText('solution', t.pageText, {
    team,
    teams: others.map((o) => o.name.toLowerCase()).join(', '),
  })
  const brings = t.brings ?? []
  const problems = t.problems ?? []
  const jobs = t.jobs ?? []
  const jobCaps = jobs
    .map((j) => (typeof j.capability === 'object' && j.capability ? j.capability : null))
    .filter((cap, i, all): cap is NonNullable<typeof cap> => cap !== null && all.findIndex((x) => x?.slug === cap.slug) === i)

  const flow =
    brings.length > 0 ? (
      <figure className="ws-brings">
        <figcaption className="ws-brings__label">{x.bringsLabel}</figcaption>
        <ul>
          {brings.map((b) => (
            <li key={b.id ?? b.text}>{b.text}</li>
          ))}
        </ul>
        <span className="ws-brings__arrow" aria-hidden="true">
          <Icon name="arrow-right" size={20} />
        </span>
        <p className="ws-brings__record">
          <Icon name="database" size={20} />
          {x.recordLabel}
          <span>{others.length ? x.seenBy : x.seenByAll}</span>
        </p>
      </figure>
    ) : undefined

  return (
    <>
      <PageHero eyebrow={x.eyebrow} title={t.gets} lead={t.lead} aside={flow}>
        <HeroActions />
      </PageHero>

      {jobs.length > 0 && (
        <section className="ws-section" aria-labelledby="jobs-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <h2 id="jobs-title" className="ws-h2">
                {x.jobsTitle}
              </h2>
            </div>
            <ol className="ws-track" style={{ '--n': jobs.length } as React.CSSProperties}>
              {jobs.map((j, i) => (
                <li key={j.id ?? j.name}>
                  <span className="ws-track__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="ws-h4">{j.name}</h3>
                  <p className="ws-small">{j.text}</p>
                </li>
              ))}
            </ol>
            {/* One link per capability: several jobs often share one, and the
                same link under each step didn't tell them apart. */}
            {jobCaps.length > 0 && (
              <p className="ws-track__caps">
                <span>{x.runsOn}</span>
                {jobCaps.map((cap) => (
                  <Link key={cap.slug} className="ws-more" href={`/platform/${cap.slug}`}>
                    {cap.name} <Icon name="arrow-right" size={16} />
                  </Link>
                ))}
              </p>
            )}
            <Illustration className="ws-track__shot" shot={shotFor('team', t.slug)} />
          </div>
        </section>
      )}

      {problems.length > 0 && (
        <section className="ws-section ws-section--sunken" aria-labelledby="ba-title">
          <div className="ws-wrap ws-split">
            <div className="ws-head">
              <h2 id="ba-title" className="ws-h2">
                {x.changesTitle}
              </h2>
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
                    <th scope="col">{x.beforeLabel}</th>
                    <th scope="col" className="ws-compare__us">
                      {x.afterLabel}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {problems.map((p) => (
                    <tr key={p.id ?? p.before}>
                      <td data-label={x.beforeLabel}>
                        <Icon name="minus" size={16} className="ws-compare__no" />
                        {p.before}
                      </td>
                      <td className="ws-compare__us" data-label={x.afterLabel}>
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

      {others.length > 0 && (
        <nav className="ws-related ws-wrap" aria-label="Other teams">
          <div className="ws-related__group">
            <p className="ws-related__label">{x.othersLabel}</p>
            <ul>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/solutions/${o.slug}`}>
                    <Icon name={o.icon} size={16} />
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <Closing title={x.closingTitle} lead={x.closingLead} />
    </>
  )
}
