import Link from 'next/link'

import type { Resource } from '@/payload-types'
import { Media } from '@/components/Media'
import { RESOURCE_TYPES, isGated } from '@/lib/v2/resources'
import { getSiteText } from '@/lib/v2/site'
import type { FormText } from '@/lib/v2/siteText'

import { Icon } from '../Icon'
import { Closing } from '../sections'
import { ResourceCard, ResourceCover } from '../resources/ResourceIndex'
import { ResourceForm } from '../resources/ResourceForm'

/** /resources/<type>/<slug>: a gated download, or a customer story. */
export async function ResourcePage({ resource: r, more }: { resource: Resource; more: Resource[] }) {
  const t = RESOURCE_TYPES[r.type]
  const gated = isGated(r)
  const { forms } = await getSiteText()
  return (
    <>
      <article>
        <header className="ws-article__head">
          <div className="ws-wrap">
            <nav className="ws-crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/resources">Resources</Link>
                </li>
                <li>
                  <Link href={`/resources/${r.type}`}>{t.label}</Link>
                </li>
              </ol>
            </nav>
            {gated ? <GatedHead r={r} /> : <StoryHead r={r} />}
          </div>
        </header>
        {gated ? <GatedBody r={r} forms={forms} /> : <StoryBody r={r} />}
      </article>

      {more.length > 0 && (
        <section className="ws-section ws-section--sunken" aria-labelledby="more-title">
          <div className="ws-wrap">
            <div className="ws-head ws-head--split">
              <h2 id="more-title" className="ws-h2">
                More resources
              </h2>
              <Link className="ws-more" href="/resources">
                All resources <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <div className="ws-posts ws-res-grid">
              {more.map((o) => (
                <ResourceCard key={o.id} r={o} level={3} />
              ))}
            </div>
          </div>
        </section>
      )}
      {!gated && <Closing title="Run your revenue process on one platform" />}
    </>
  )
}

function GatedHead({ r }: { r: Resource }) {
  const details = (r.details ?? []).map((d) => d.text)
  return (
    <>
      <p className="ws-eyebrow">{RESOURCE_TYPES[r.type].singular}</p>
      <h1 className="ws-h1">{r.title}</h1>
      <p className="ws-lead">{r.intro || r.summary}</p>
      {(details.length > 0 || r.bestFor) && (
        <p className="ws-article__meta">
          {r.bestFor && <span>Best for: {r.bestFor}</span>}
          {details.map((m, i) => (
            <span key={m} className="ws-res__meta">
              {(i > 0 || r.bestFor) && <span aria-hidden="true">·</span>}
              {m}
            </span>
          ))}
        </p>
      )}
    </>
  )
}

function GatedBody({ r, forms }: { r: Resource; forms: FormText }) {
  const t = RESOURCE_TYPES[r.type]
  const cover = r.cover && typeof r.cover === 'object' ? r.cover : null
  const inside = r.inside ?? []
  const findings = r.findings ?? []
  const contents = r.contents ?? []
  const hosts = r.hosts ?? []
  return (
    <div className="ws-wrap ws-resdetail">
      <div className="ws-resdetail__main">
        {r.type === 'templates' && r.preview ? (
          <figure className="ws-preview">
            <pre>{r.preview}</pre>
            <figcaption className="ws-small">Preview. The full template comes with the download.</figcaption>
          </figure>
        ) : cover ? (
          <Media resource={cover} />
        ) : (
          <ResourceCover r={r} shape={r.type === 'webinars' ? 'wide' : 'portrait'} />
        )}

        {findings.length > 0 && (
          <section aria-labelledby="findings-title">
            <h2 id="findings-title" className="ws-h3">
              Key findings
            </h2>
            <ul className="ws-cells ws-cols-3 ws-findings">
              {findings.map((f) => (
                <li key={f.id ?? f.value}>
                  <span className="ws-findings__value">{f.value}</span>
                  <span className="ws-small">{f.label}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {inside.length > 0 && (
          <section aria-labelledby="inside-title">
            <h2 id="inside-title" className="ws-h3">
              {r.type === 'webinars' ? 'What you’ll learn' : 'What’s inside'}
            </h2>
            <ul className="ws-checks">
              {inside.map((x) => (
                <li key={x.id ?? x.text}>
                  <Icon name="check" size={20} />
                  {x.text}
                </li>
              ))}
            </ul>
          </section>
        )}

        {contents.length > 0 && (
          <section aria-labelledby="contents-title">
            <h2 id="contents-title" className="ws-h3">
              What the report covers
            </h2>
            <ol className="ws-contents">
              {contents.map((c) => (
                <li key={c.id ?? c.text}>{c.text}</li>
              ))}
            </ol>
          </section>
        )}

        {hosts.length > 0 && (
          <section aria-labelledby="hosts-title">
            <h2 id="hosts-title" className="ws-h3">
              {hosts.length > 1 ? 'Speakers' : 'Speaker'}
            </h2>
            <ul className="ws-hosts">
              {hosts.map((h) => (
                <li key={h.id ?? h.name}>
                  <span className="rv-avatar" aria-hidden="true">
                    {h.name
                      .split(' ')
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                  <span>
                    <b>{h.name}</b>
                    {h.role && <span className="ws-small">{h.role}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {t.formType && (
        <aside className="ws-resdetail__form" aria-label={t.formTitle}>
          <ResourceForm
            resource={`${r.type}/${r.slug}`}
            formType={t.formType}
            title={r.title}
            heading={t.formTitle}
            submit={t.submit}
            text={forms}
          />
        </aside>
      )}
    </div>
  )
}

function StoryHead({ r }: { r: Resource }) {
  const c = r.customer ?? {}
  const facts = [
    ['Industry', c.industry],
    ['Team size', c.size],
  ].filter((f): f is [string, string] => Boolean(f[1]))
  return (
    <>
      {c.name && <p className="ws-eyebrow">{c.name}</p>}
      <h1 className="ws-h1">{r.title}</h1>
      <p className="ws-lead">{r.summary}</p>
      {facts.length > 0 && (
        <dl className="ws-facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  )
}

function StoryBody({ r }: { r: Resource }) {
  const stats = r.stats ?? []
  const sections = r.storySections ?? []
  return (
    <div className="ws-wrap ws-story">
      {stats.length > 0 && (
        <ul className={`ws-cells ws-cols-${Math.min(stats.length, 4)} ws-findings ws-story__stats`}>
          {stats.map((s) => (
            <li key={s.id ?? s.label}>
              <span className="ws-findings__value">{s.value}</span>
              <span className="ws-small">{s.label}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="ws-story__body">
        {sections.map((s) => (
          <section key={s.id ?? s.title} className="ws-story__part">
            {s.eyebrow && <p className="ws-eyebrow">{s.eyebrow}</p>}
            <h2 className="ws-h3">{s.title}</h2>
            {s.text && <p className="ws-body">{s.text}</p>}
          </section>
        ))}
        {r.quote?.text && (
          <figure className="ws-quote">
            <blockquote>
              <p>&ldquo;{r.quote.text}&rdquo;</p>
            </blockquote>
            {r.quote.name && (
              <figcaption>
                <b>{r.quote.name}</b>
                {r.quote.role && <>, {r.quote.role}</>}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </div>
  )
}
