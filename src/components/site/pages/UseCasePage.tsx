import Link from 'next/link'

import { pageText } from '@/lib/v2/pageText'
import { getShellActions } from '@/lib/v2/shell'
import type { Module, UseCase } from '@/payload-types'

import { Cta } from '../Cta'
import { Icon } from '../Icon'
import { Closing, Crumbs, ModuleTiles, PageHero, PointRows } from '../sections'

/** /use-cases/<slug>: one job, the problems behind it, and the modules that solve it. */
export async function UseCasePage({ useCase: u }: { useCase: UseCase }) {
  const { primary } = await getShellActions()
  const name = u.shortName || u.name
  const t = pageText('useCase', u.pageText, { name })
  const problems = u.problems ?? []
  const sections = u.sections ?? []
  const modules = (u.modules ?? []).filter(
    (m): m is Module => typeof m === 'object' && m !== null && m.isPublished !== false,
  )

  return (
    <>
      <Crumbs
        items={[
          { label: 'Solutions', href: '/solutions' },
          { label: 'Use cases', href: '/solutions#use-cases' },
          { label: name },
        ]}
      />
      <PageHero eyebrow={u.badge || 'Use case'} title={u.pageTitle || u.heroHeading} lead={u.lead || u.heroDescription}>
        <Cta href={primary.href} kind="light">
          {primary.label}
        </Cta>
        <Cta href={t.heroLinkHref} kind="outline-light">
          {t.heroLinkLabel}
        </Cta>
      </PageHero>

      {problems.length > 0 && (
        <section className="ws-section" aria-labelledby="problem-title">
          <div className="ws-wrap">
            <div className="ws-head">
              <h2 id="problem-title" className="ws-h2">
                {u.problemsTitle || u.painHeading}
              </h2>
            </div>
            <ol className={`ws-cells ws-cols-${Math.min(Math.max(problems.length, 2), 3)} ws-numbered`}>
              {problems.map((p, i) => (
                <li key={p.id ?? p.title}>
                  <p className="ws-how__n">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="ws-h4">{p.title}</h3>
                  {p.text && <p className="ws-small">{p.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <section className="ws-section ws-section--sunken" aria-label="How Revnator helps">
          <div className="ws-wrap">
            <PointRows items={sections} />
          </div>
        </section>
      )}

      {modules.length > 0 && (
        <section className="ws-section" aria-labelledby="powered-title">
          <div className="ws-wrap">
            <div className="ws-head ws-head--split">
              <div className="ws-head">
                <h2 id="powered-title" className="ws-h2">
                  {t.modulesTitle}
                </h2>
              </div>
              <Link className="ws-more" href="/solutions#use-cases">
                {t.allLabel} <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <ModuleTiles items={modules} />
          </div>
        </section>
      )}

      <Closing title={u.closingTitle || undefined} lead={t.closingLead} />
    </>
  )
}
