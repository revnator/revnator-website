import Link from 'next/link'

import type { Resource } from '@/payload-types'
import type { ResourceType } from '@/collections/Resources'
import type { PageText } from '@/lib/v2/pageText'
import { RESOURCE_TYPE_ORDER, resourceHref, type ResourceTypeInfo, type ResourceTypes } from '@/lib/v2/resources'

import { PostCard, type PostSummary } from '../blog/PostCard'
import { Icon } from '../Icon'
import { Logo } from '../Logo'
import { Steps } from '../Steps'

export function ResourceCard({ r, t, level = 2 }: { r: Resource; t: ResourceTypeInfo; level?: 2 | 3 }) {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <article className="ws-res">
      <Link href={resourceHref(r)} className="ws-res__link">
        <span className="ws-res__type">
          <span className="ws-res__icon">
            <Icon name={t.icon} size={20} />
          </span>
          {t.singular}
        </span>
        <H className="ws-res__title">{r.title}</H>
        <p className="ws-small ws-res__desc">{r.summary}</p>
        <span className="ws-res__go">
          {t.action} <Icon name="arrow-right" size={16} />
        </span>
      </Link>
    </article>
  )
}

/**
 * A generated cover: the grain field with the reversed logo, the type and
 * title on the dark side and the stepped columns on the lit side.
 */
export function ResourceCover({
  r,
  t,
  shape = 'portrait',
}: {
  r: Resource
  t: ResourceTypeInfo
  shape?: 'portrait' | 'wide'
}) {
  return (
    <div className={`ws-cover ws-cover--${shape} ws-field ws-field--section`} aria-hidden="true">
      <Logo tone="reversed" height={18} label={null} />
      <div className="ws-cover__text">
        <span className="ws-eyebrow ws-eyebrow--on-dark">{t.singular}</span>
        <span className="ws-cover__title">{r.title}</span>
      </div>
      {r.type === 'webinars' ? (
        <span className="ws-cover__play">
          <Icon name="play" size={24} />
        </span>
      ) : (
        <div className="ws-cover__art">
          <Steps />
        </div>
      )}
    </div>
  )
}

type Props = {
  resources: Resource[]
  type?: ResourceType
  types: ResourceTypes
  text: PageText<'resources'>
  heading: string
  lead: string
  posts?: PostSummary[]
}

/**
 * The hub (/resources) and each type page (/resources/ebooks and so on):
 * type tabs, and on the hub a featured item and the latest blog posts.
 */
export function ResourceIndex({ resources, type, types, text, heading, lead, posts = [] }: Props) {
  const shown = RESOURCE_TYPE_ORDER.filter((k) => resources.some((r) => r.type === k))
  const featured = type ? null : (resources.find((r) => r.featured) ?? null)
  const list = type ? resources.filter((r) => r.type === type) : resources.filter((r) => r !== featured)
  const t = type ? types[type] : null

  return (
    <>
      <section className="ws-section ws-blog ws-resources">
        <div className="ws-wrap">
          <div className="ws-head">
            <p className="ws-eyebrow">{text.eyebrow}</p>
            <h1 className="ws-h1">{t ? t.label : heading}</h1>
            <p className="ws-lead">{t ? t.lead : lead}</p>
          </div>

          <nav className="ws-cats" aria-label="Resource types">
            <ul>
              <li>
                <Link href="/resources" aria-current={!type ? 'page' : undefined}>
                  {text.allLabel}
                </Link>
              </li>
              {shown.map((k) => (
                <li key={k}>
                  <Link href={`/resources/${k}`} aria-current={type === k ? 'page' : undefined}>
                    {types[k].label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog">{text.blogLabel}</Link>
              </li>
            </ul>
          </nav>

          {featured && (
            <article className="ws-featured ws-field ws-field--section ws-res-featured">
              <Link href={resourceHref(featured)} className="ws-featured__link">
                <span className="ws-eyebrow ws-eyebrow--on-dark">
                  {text.featuredLabel} · {types[featured.type].singular}
                </span>
                <h2 className="ws-h2">{featured.title}</h2>
                <p className="ws-lead">{featured.summary}</p>
                <p className="ws-featured__meta">
                  <span className="ws-featured__go">
                    {types[featured.type].action} <Icon name="arrow-right" size={16} />
                  </span>
                </p>
              </Link>
              <div className="ws-res-featured__art">
                <Steps data-art="" />
              </div>
            </article>
          )}

          {list.length > 0 ? (
            <div className="ws-posts ws-res-grid">
              {list.map((r) => (
                <ResourceCard key={r.id} r={r} t={types[r.type]} />
              ))}
            </div>
          ) : (
            <p className="ws-body">{text.emptyText}</p>
          )}
        </div>
      </section>

      {!type && posts.length > 0 && (
        <section className="ws-section ws-section--sunken" aria-labelledby="latest-title">
          <div className="ws-wrap">
            <div className="ws-head ws-head--split">
              <h2 id="latest-title" className="ws-h2">
                {text.latestTitle}
              </h2>
              <Link className="ws-more" href="/blog">
                {text.allArticlesLabel} <Icon name="arrow-right" size={16} />
              </Link>
            </div>
            <div className="ws-posts">
              {posts.slice(0, 3).map((p) => (
                <PostCard key={p.slug} p={p} level={3} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
