import type {
  ArchitectureBlock,
  CardsBlock,
  ClosingBlock,
  ComparisonTableBlock,
  FaqBlock,
  FlowBlock,
  HowItWorksBlock,
  PageHeroBlock,
  PointRowsBlock,
  RoadmapBlock,
  StatementBlock,
} from '@/payload-types'

import { HowItWorks, HowMarks, type HowStep } from '@/components/site/home/HowItWorks'
import { PlatformStory } from '@/components/site/home/PlatformStory'
import { TwoIntelligences } from '@/components/site/home/TwoIntelligences'
import { Icon } from '@/components/site/Icon'
import { JsonLd, faqPageLd } from '@/components/site/JsonLd'
import { Steps } from '@/components/site/Steps'
import { blockText } from '@/lib/v2/blockText'
import { fill } from '@/lib/v2/siteText'

import {
  Actions,
  type BlockContext,
  colsClass,
  Head,
  hasHead,
  icon,
  itemHeading,
  labelId,
  MoreLink,
  Section,
  SmartLink,
  Split,
  Title,
} from './shared'

type P<T> = { block: T; ctx: BlockContext }

// ── Heroes and closings ─────────────────────────────────────────────────

export function PageHero({ block: b, ctx }: P<PageHeroBlock>) {
  const titleId = `${ctx.id}-title`
  const H = ctx.first ? 'h1' : 'h2'

  if (b.variant === 'cover') {
    // The home cover: the one dark grain field at the top of the page. The
    // heading and the lead sit side by side, left-aligned, over the story.
    return (
      <section className="ws-hero ws-field ws-field--cover" aria-labelledby={titleId}>
        <div className="ws-wrap ws-hero__inner">
          <div className="ws-hero__text">
            <div className="ws-hero__title">
              {b.eyebrow && <p className="ws-eyebrow ws-eyebrow--on-dark">{b.eyebrow}</p>}
              <H id={titleId} className="ws-display">
                {b.title}
              </H>
            </div>
            <div className="ws-hero__side">
              {b.lead && <p className="ws-lead">{b.lead}</p>}
              <Actions actions={b.actions} onDark />
              {b.note && <p className="ws-hero__note">{b.note}</p>}
            </div>
          </div>
          <PlatformStory text={blockText('story', b.storyText)} />
        </div>
      </section>
    )
  }

  const highlights = b.highlights ?? []
  return (
    <>
      <section className="ws-pagehero ws-field ws-field--section" aria-labelledby={titleId}>
        <div className="ws-wrap ws-pagehero__inner">
          <div className="ws-pagehero__text">
            {b.eyebrow && <p className="ws-eyebrow ws-eyebrow--on-dark">{b.eyebrow}</p>}
            <H id={titleId} className="ws-h1">
              {b.title}
            </H>
            {b.lead && <p className="ws-lead">{b.lead}</p>}
            <Actions actions={b.actions} onDark />
            {b.note && <p className="ws-hero__note">{b.note}</p>}
          </div>
        </div>
        {b.showArt !== false && (
          <div className="ws-pagehero__art">
            <Steps data-art="" />
          </div>
        )}
      </section>
      {highlights.length > 0 && (
        <div className="ws-highlights">
          <ul className="ws-wrap" aria-label="Highlights">
            {highlights.map((h) => (
              <li key={h.id ?? h.text}>
                <Icon name="check" size={16} />
                {h.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

export function Closing({ block: b, ctx }: P<ClosingBlock>) {
  const titleId = `${ctx.id}-title`
  const offer = b.offer ?? []
  const H = ctx.first ? 'h1' : 'h2'
  // Without numbered steps the closing is a light end band. The dark field with
  // the steps is kept for pages whose main job is the sign-up (home, pricing),
  // so it still registers when a visitor reaches it.
  if (offer.length === 0) {
    return (
      <section className="ws-section ws-endband" aria-labelledby={titleId}>
        <div className="ws-wrap">
          <div className="ws-endband__head">
            <div className="ws-head">
              <H id={titleId} className="ws-h2">
                {b.title}
              </H>
              {b.lead && <p className="ws-lead">{b.lead}</p>}
            </div>
            <Actions actions={b.actions} />
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="ws-closing ws-field ws-field--cover" aria-labelledby={titleId}>
      <div className="ws-wrap ws-closing__inner">
        <div>
          {b.eyebrow && <p className="ws-eyebrow ws-eyebrow--on-dark">{b.eyebrow}</p>}
          {ctx.first ? (
            <h1 id={titleId} className="ws-h1">
              {b.title}
            </h1>
          ) : (
            <h2 id={titleId} className="ws-h1">
              {b.title}
            </h2>
          )}
          {b.lead && <p className="ws-lead">{b.lead}</p>}
          <Actions actions={b.actions} onDark />
        </div>
        {offer.length > 0 && (
          <ol className="ws-closing__offer">
            {offer.map((o, i) => (
              <li key={o.id ?? o.text}>
                <span className="ws-closing__n">{i + 1}</span>
                {o.text}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

// ── Content sections ────────────────────────────────────────────────────

export function Statement({ block: b, ctx }: P<StatementBlock>) {
  if (b.art === 'twoIntelligences') {
    return (
      <Section settings={b.settings} className="ws-statement" labelledBy={labelId(b.head, ctx)}>
        <Head head={b.head} ctx={ctx} />
        <div className="ws-statement__inner">
          <TwoIntelligences text={blockText('twin', b.twinText)} />
          <div className="ws-statement__text">
            <p className="ws-statement__title">{b.statement}</p>
            {b.text && <p className="ws-lead">{b.text}</p>}
          </div>
        </div>
      </Section>
    )
  }
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Split head={b.head} ctx={ctx}>
        <div className="ws-about__text">
          <p className="ws-lead">{b.statement}</p>
          {b.text && <p className="ws-body">{b.text}</p>}
          {b.art === 'revenueEquation' && <RevenueEquation labels={b.labels} />}
        </div>
      </Split>
    </Section>
  )
}

type Card = NonNullable<CardsBlock['items']>[number]

function RevenueEquation({ labels }: { labels: unknown }) {
  const t = blockText('revenueEquation', labels)
  return (
    <p className="ws-revenue">
      <span>{t.revenue}</span>
      <b aria-hidden="true">=</b>
      <span className="rv-visually-hidden"> equals </span>
      <span>{t.volume}</span>
      <b aria-hidden="true">×</b>
      <span className="rv-visually-hidden"> times </span>
      <span>{t.pricing}</span>
    </p>
  )
}

function Points({ points }: { points?: Card['points'] }) {
  if (!points?.length) return null
  return (
    <ul className="ws-checks ws-checks--s">
      {points.map((p) => (
        <li key={p.id ?? p.text}>
          <Icon name="check" size={16} />
          {p.text}
        </li>
      ))}
    </ul>
  )
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

export function Cards({ block: b, ctx }: P<CardsBlock>) {
  const items = b.items ?? []
  const style = b.style ?? 'icon'
  const labelledBy = labelId(b.head, ctx)

  // No cards but a link: a call-out band, such as Enterprise on the pricing page.
  if (items.length === 0) {
    if (!hasHead(b.head)) return null
    const link = b.head?.link
    return (
      <Section settings={b.settings} labelledBy={labelledBy}>
        <div className="ws-enterprise">
          <div>
            {b.head?.eyebrow && <p className="ws-eyebrow">{b.head.eyebrow}</p>}
            {b.head?.title && (
              <Title id={`${ctx.id}-title`} first={ctx.first}>
                {b.head.title}
              </Title>
            )}
            {b.head?.lead && <p className="ws-lead">{b.head.lead}</p>}
          </div>
          {link?.href && link.label && (
            <Actions actions={[{ label: link.label, href: link.href }]} />
          )}
        </div>
      </Section>
    )
  }

  if (style === 'list') {
    return (
      <Section settings={b.settings} labelledBy={labelledBy}>
        <Split head={b.head} ctx={ctx}>
          <ul className="ws-beliefs">
            {items.map((c) => (
              <li key={c.id ?? c.title}>
                <h3 className="ws-h4">{c.title}</h3>
                {c.text && <p className="ws-body">{c.text}</p>}
              </li>
            ))}
          </ul>
        </Split>
      </Section>
    )
  }

  if (style === 'person') {
    return (
      <Section settings={b.settings} labelledBy={labelledBy}>
        <Split head={b.head} ctx={ctx}>
          <div className="ws-people">
            {items.map((c) => (
              <figure key={c.id ?? c.title} className="ws-founder">
                <span className="rv-avatar rv-avatar--l" aria-hidden="true">
                  {initials(c.title)}
                </span>
                <figcaption>
                  <p className="ws-h3">{c.title}</p>
                  {c.kicker && <p className="ws-founder__role">{c.kicker}</p>}
                  {c.text && <p className="ws-body">{c.text}</p>}
                  {c.link?.href && c.link.label && <MoreLink href={c.link.href}>{c.link.label}</MoreLink>}
                </figcaption>
              </figure>
            ))}
          </div>
        </Split>
      </Section>
    )
  }

  if (style === 'timeline') {
    const H = itemHeading(b.head, ctx)
    const now = blockText('timeline', b.labels).current
    return (
      <Section settings={b.settings} labelledBy={labelledBy}>
        <Head head={b.head} ctx={ctx} />
        <ol className="ws-milestones" style={{ ['--n' as string]: Math.min(items.length, 6) }}>
          {items.map((c, i) => (
            <li
              key={c.id ?? c.title}
              className={c.current ? 'ws-current' : undefined}
              aria-current={c.current ? 'step' : undefined}
              style={{ ['--i' as string]: i }}
            >
              <p className="ws-milestones__when">
                {c.kicker}
                {c.current && <span className="rv-tag rv-tag--s rv-tag--brand">{now}</span>}
              </p>
              <H className="ws-h4">{c.title}</H>
              {c.text && <p className="ws-small">{c.text}</p>}
            </li>
          ))}
        </ol>
      </Section>
    )
  }

  const cols = colsClass(b.columns)
  const wide = Number(b.columns) >= 4
  const H = itemHeading(b.head, ctx)

  if (style === 'icon') {
    // Rows between hairlines, not a grid of equal icon cards (DESIGN.md).
    return (
      <Section settings={b.settings} labelledBy={labelledBy}>
        <Head head={b.head} ctx={ctx} />
        <ul className="ws-irows ws-others">
          {items.map((c) => {
            const inner = (
              <>
                {c.icon ? <Icon name={icon(c.icon)} size={24} className="ws-irow__icon" /> : <span />}
                <div className="ws-irow__name">
                  <H className="ws-h4">{c.title}</H>
                  {c.kicker && <span className="ws-irow__kicker">{c.kicker}</span>}
                </div>
                <div className="ws-irow__body">
                  {c.text && <p className="ws-small">{c.text}</p>}
                  <Points points={c.points} />
                  {c.tag && (
                    <span className="ws-irow__tags">
                      <span className="rv-tag rv-tag--s">{c.tag}</span>
                    </span>
                  )}
                  {c.link?.href && c.link.label && <span className="ws-irow__more">{c.link.label}</span>}
                </div>
                {c.link?.href ? <Icon name="arrow-right" size={16} className="ws-irow__go" /> : <span />}
              </>
            )
            return (
              <li key={c.id ?? c.title}>
                {c.link?.href ? (
                  <SmartLink href={c.link.href} className="ws-irow">
                    {inner}
                  </SmartLink>
                ) : (
                  <div className="ws-irow">{inner}</div>
                )}
              </li>
            )
          })}
        </ul>
      </Section>
    )
  }

  // numbered and plain
  const List = style === 'numbered' ? 'ol' : 'ul'
  return (
    <Section settings={b.settings} labelledBy={labelledBy}>
      <Head head={b.head} ctx={ctx} />
      <List className={`ws-cells ${cols} ws-numbered`}>
        {items.map((c, i) => (
          <li key={c.id ?? c.title} className={c.current ? 'ws-current' : undefined}>
            {style === 'numbered' && <p className="ws-how__n">{c.kicker || String(i + 1).padStart(2, '0')}</p>}
            {style === 'plain' && c.kicker && <p className="ws-how__n">{c.kicker}</p>}
            <H className={wide ? 'ws-h4' : 'ws-h3'}>{c.title}</H>
            {c.text && <p className={wide ? 'ws-small' : 'ws-body'}>{c.text}</p>}
            <Points points={c.points} />
            {c.tag && (
              <p>
                <span className="rv-tag rv-tag--s">
                  {c.icon && <Icon name={icon(c.icon)} size={16} />}
                  {c.tag}
                </span>
              </p>
            )}
            {c.link?.href && c.link.label && <MoreLink href={c.link.href}>{c.link.label}</MoreLink>}
          </li>
        ))}
      </List>
    </Section>
  )
}

export function PointRows({ block: b, ctx }: P<PointRowsBlock>) {
  const rows = b.rows ?? []
  const H = itemHeading(b.head, ctx)
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      <ol className="ws-rows">
        {rows.map((s) => (
          <li key={s.id ?? s.title} className="ws-row">
            <div className="ws-head">
              {s.eyebrow && <p className="ws-eyebrow">{s.eyebrow}</p>}
              <H className="ws-h2">{s.title}</H>
              {s.text && <p className="ws-lead">{s.text}</p>}
            </div>
            <ul className="ws-checks">
              {(s.points ?? []).map((p) => (
                <li key={p.id ?? p.text}>
                  <Icon name="check" size={20} />
                  {p.text}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Faq({ block: b, ctx }: P<FaqBlock>) {
  const items = b.items ?? []
  const list = (
    <div className="rv-accordion ws-faq">
      {items.map((f) => (
        <details key={f.id ?? f.question}>
          <summary>
            {f.question}
            <Icon name="chevron-down" size={20} />
          </summary>
          <div>
            <p>{f.answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      {items.length > 0 && <JsonLd data={faqPageLd(items)} />}
      {b.head?.layout === 'split' ? (
        <Split head={b.head} ctx={ctx}>
          {list}
        </Split>
      ) : (
        <>
          <Head head={b.head} ctx={ctx} />
          {list}
        </>
      )}
    </Section>
  )
}

export function ComparisonTable({ block: b, ctx }: P<ComparisonTableBlock>) {
  const rows = b.rows ?? []
  const before = b.beforeLabel || 'Separate tools'
  const after = b.afterLabel || 'Revnator'
  const withArea = rows.some((r) => r.area)
  const table = (
    <div
      className="ws-compare ws-compare--stack"
      role="region"
      aria-label={`${before} compared with ${after}`}
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            {withArea && (
              <th scope="col">
                <span className="rv-visually-hidden">Area</span>
              </th>
            )}
            <th scope="col">{before}</th>
            <th scope="col" className="ws-compare__us">
              {after}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id ?? r.before}>
              {withArea && <th scope="row">{r.area}</th>}
              <td data-label={before}>
                <Icon name="minus" size={16} className="ws-compare__no" />
                {r.before}
              </td>
              <td className="ws-compare__us" data-label={after}>
                <Icon name="check" size={16} className="ws-compare__yes" />
                {r.href ? <SmartLink href={r.href}>{r.after}</SmartLink> : r.after}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      {b.head?.layout === 'split' ? (
        <Split head={b.head} ctx={ctx}>
          {table}
        </Split>
      ) : (
        <>
          <Head head={b.head} ctx={ctx} />
          {table}
        </>
      )}
    </Section>
  )
}

const STATUS: Record<string, string> = {
  live: ' rv-tag--success',
  beta: ' rv-tag--ai',
  next: '',
  planned: '',
}

export function Roadmap({ block: b, ctx }: P<RoadmapBlock>) {
  const stages = b.stages ?? []
  const t: Record<string, string> = blockText('roadmap', b.labels)
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      <ol className={`ws-roadmap ws-cells ${colsClass(String(Math.min(Math.max(stages.length, 2), 4)))}`}>
        {stages.map((r) => {
          const key = r.status in STATUS ? r.status : 'next'
          return (
            <li
              key={r.id ?? r.title}
              className={`ws-roadmap__stage${r.current ? ' ws-current' : ''}`}
              aria-current={r.current ? 'step' : undefined}
            >
              <p className="ws-roadmap__meta">
                <span>{r.stage}</span>
                <span className={`rv-tag rv-tag--s${STATUS[key]}`}>{t[key]}</span>
              </p>
              <h3 className="ws-h4">{r.title}</h3>
              {r.text && <p className="ws-small">{r.text}</p>}
              <span className="ws-roadmap__rise" aria-hidden="true" />
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

const WHO = {
  buyer: { icon: 'user', brand: false },
  automatic: { icon: 'automation', brand: true },
  team: { icon: 'team', brand: false },
} as const

export function Flow({ block: b, ctx }: P<FlowBlock>) {
  const steps = b.steps ?? []
  const t = blockText('flow', b.labels)
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      {/* A wire (the list's ::before) runs through the steps and wipes in once; the text never moves. */}
      <ol className="ws-process" data-art="">
        {steps.map((s, i) => {
          const key = s.who ?? 'automatic'
          const who = WHO[key]
          return (
            <li key={s.id ?? s.title} className="ws-process__step" style={{ ['--i' as string]: i }}>
              <span className="ws-process__marker" aria-hidden="true">
                <Icon name={icon(s.icon, 'check')} size={20} />
              </span>
              <p className="ws-process__n">{fill(t.step, { n: String(i + 1) })}</p>
              <h3 className="ws-h4">{s.title}</h3>
              <p className="ws-small">{s.text}</p>
              <span className={`rv-tag rv-tag--s${who.brand ? ' rv-tag--brand' : ''}`}>
                <Icon name={who.icon} size={16} />
                {t[key]}
              </span>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

export function HowItWorksSection({ block: b, ctx }: P<HowItWorksBlock>) {
  const steps: HowStep[] = (b.steps ?? []).map((s, i) => ({
    n: String(i + 1).padStart(2, '0'),
    title: s.title,
    text: s.text,
    tags: (s.capabilities ?? [])
      .filter((c): c is Exclude<typeof c, number> => typeof c === 'object' && c !== null)
      .map((c) => ({ label: c.name, href: `/platform/${c.slug}` })),
  }))
  const animated = b.display !== 'numbered' && steps.length === 3
  const art = blockText('howDiagram', b.diagramText)
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      {animated && <HowMarks />}
      <Head head={b.head} ctx={ctx} />
      {!animated ? (
        <ol className={`ws-cells ${colsClass(String(Math.min(Math.max(steps.length, 2), 4)))} ws-numbered`}>
          {steps.map((s) => (
            <li key={s.n}>
              <p className="ws-how__n">{s.n}</p>
              <h3 className="ws-h3">{s.title}</h3>
              <p className="ws-body">{s.text}</p>
              {s.tags.length > 0 && (
                <p className="ws-how__mods">
                  {s.tags.map((t) => (
                    <SmartLink key={t.href} className="rv-tag rv-tag--brand" href={t.href}>
                      {t.label}
                    </SmartLink>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <HowItWorks steps={steps} text={art} />
      )}
    </Section>
  )
}

export function Architecture({ block: b, ctx }: P<ArchitectureBlock>) {
  const t = blockText('architecture', b.labels)
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      <div className="ws-arch">
        <div className="ws-arch__col">
          <p className="ws-arch__label">{t.sources}</p>
          <ul>
            {(b.sources ?? []).map((s) => (
              <li key={s.id ?? s.label} className="ws-arch__chip">
                <Icon name={icon(s.icon)} size={16} />
                {s.label}
              </li>
            ))}
          </ul>
        </div>
        <span className="ws-arch__arrow" aria-hidden="true">
          <Icon name="arrow-right" size={24} />
        </span>
        <div className="ws-arch__platform">
          <p className="ws-arch__label">{t.platform}</p>
          <div className="ws-arch__layers">
            {(b.layers ?? []).map((l) => (
              <div key={l.id ?? l.name} className="ws-arch__layer">
                <p className="ws-arch__lname">{l.name}</p>
                {(l.items ?? []).map((t) => (
                  <span key={t.id ?? t.label} className="ws-arch__chip">
                    <Icon name={icon(t.icon)} size={16} />
                    {t.label}
                  </span>
                ))}
              </div>
            ))}
          </div>
          {(b.bands ?? []).map((band) => (
            <p key={band.id ?? band.text} className={`ws-arch__band${band.ai ? ' ws-arch__band--ai' : ''}`}>
              <Icon name={icon(band.icon, band.ai ? 'ai' : 'plug')} size={16} />
              {band.text}
            </p>
          ))}
        </div>
        {b.outcome && (
          <>
            <span className="ws-arch__arrow" aria-hidden="true">
              <Icon name="arrow-right" size={24} />
            </span>
            <div className="ws-arch__col ws-arch__out">
              <p className="ws-arch__label">{b.outcomeLabel || 'Outcome'}</p>
              <p className="ws-h4">{b.outcome}</p>
            </div>
          </>
        )}
      </div>
    </Section>
  )
}
