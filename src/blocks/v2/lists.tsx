import type {
  Capability,
  CapabilityTilesBlock,
  CollectionListBlock,
  ConfirmationBlock,
  ContactFormBlock,
  Module,
  ModuleCardsBlock,
  PricingCompareBlock,
  PricingPlansBlock,
  SignupFormBlock,
  Solution,
  TeamCardsBlock,
} from '@/payload-types'

import { icons } from '@/design-system/icons'
import { ContactForm } from '@/components/site/contact/ContactForm'
import { SignupForm } from '@/components/site/forms/SignupForm'
import { getSiteEmails, getSiteText } from '@/lib/v2/site'
import { type FormText, withDefaults } from '@/lib/v2/siteText'
import { Icon } from '@/components/site/Icon'
import { Plans } from '@/components/site/pricing/Plans'
import { CapabilityTiles, ModuleIndex, ModuleTiles } from '@/components/site/sections'
import { getCapabilities, getSolutions } from '@/lib/v2/data'
import { sectionIcon } from '@/lib/v2/docs'
import { getLegalDocs, legalIcon } from '@/lib/v2/legal'
import { formatDate } from '@/components/site/blog/PostCard'
import {
  getDocTopics,
  getLatestBlogPosts,
  getLatestNews,
  getModules,
  getResources,
  getUseCases,
} from '@/lib/v2/pages'

import { type BlockContext, hasHead, Head, icon, labelId, Section, SmartLink, Split, Title, itemHeading } from './shared'

type P<T> = { block: T; ctx: BlockContext }

/** Relationship values arrive as documents at depth 1; ids mean "not populated". */
function populated<T extends { id: number }>(values: (number | T)[] | null | undefined): T[] {
  return (values ?? []).filter((v): v is T => typeof v === 'object' && v !== null)
}

export async function CapabilityTilesSection({ block: b, ctx }: P<CapabilityTilesBlock>) {
  const chosen = populated<Capability>(b.capabilities).filter((c) => c.isPublished !== false)
  const items = chosen.length ? chosen : await getCapabilities()
  if (!items.length) return null
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      <CapabilityTiles items={items} />
    </Section>
  )
}

export async function ModuleCardsSection({ block: b, ctx }: P<ModuleCardsBlock>) {
  const chosen = populated<Module>(b.modules).filter((m) => m.isPublished !== false)
  if (chosen.length) {
    return (
      <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
        <Head head={b.head} ctx={ctx} />
        <ModuleTiles items={chosen} />
      </Section>
    )
  }
  // The full list follows the platform's own hierarchy: one row per capability,
  // its modules listed beside it, instead of twelve equal cards.
  const [modules, capabilities] = await Promise.all([getModules(), getCapabilities()])
  if (!modules.length) return null
  const capId = (m: Module) => (typeof m.capability === 'object' && m.capability ? m.capability.id : m.capability)
  const groups = capabilities.map((c) => ({ capability: c, modules: modules.filter((m) => capId(m) === c.id) }))
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      <ModuleIndex groups={groups} heading={itemHeading(b.head, ctx)} />
    </Section>
  )
}

export async function TeamCardsSection({ block: b, ctx }: P<TeamCardsBlock>) {
  const chosen = populated<Solution>(b.solutions).filter((s) => s.isPublished !== false)
  const items = chosen.length ? chosen : await getSolutions()
  if (!items.length) return null
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      {/* Rows, not equal cards: team and role, what it gets, what it brings. */}
      <ul className="ws-irows ws-irows--teams">
        {items.map((t) => (
          <li key={t.slug}>
            <SmartLink href={`/solutions/${t.slug}`} className="ws-irow">
              <Icon name={icon(t.icon)} size={24} className="ws-irow__icon" />
              <div className="ws-irow__name">
                <h3 className="ws-h4">{t.name}</h3>
                {t.role && <span className="ws-irow__kicker">{t.role}</span>}
              </div>
              <div className="ws-irow__body">
                <p className="ws-small">{t.gets}</p>
                {(t.brings ?? []).length > 0 && (
                  <span className="ws-irow__tags">
                    <span className="ws-irow__label">Brings</span>
                    {(t.brings ?? []).map((x) => (
                      <span key={x.id ?? x.text} className="rv-tag rv-tag--s">
                        {x.text}
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <Icon name="arrow-right" size={16} className="ws-irow__go" />
            </SmartLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}

// ── Latest items ────────────────────────────────────────────────────────

type Item = {
  key: string
  href: string
  icon: keyof typeof icons
  label: string
  title: string
  text?: string | null
  note?: string
  more?: string
}

const RESOURCE_LABEL: Record<string, string> = {
  ebooks: 'E-book',
  whitepapers: 'Whitepaper',
  templates: 'Template',
  webinars: 'Webinar',
  'case-studies': 'Customer story',
}
const RESOURCE_ICON: Record<string, keyof typeof icons> = {
  ebooks: 'book-open',
  whitepapers: 'file-text',
  templates: 'layers',
  webinars: 'play',
  'case-studies': 'team',
}

const safeIcon = (name: unknown, fallback: keyof typeof icons): keyof typeof icons =>
  typeof name === 'string' && name in icons ? (name as keyof typeof icons) : fallback

async function listItems(source: CollectionListBlock['source'], limit: number): Promise<Item[]> {
  switch (source) {
    case 'useCases':
      return (await getUseCases()).slice(0, limit).map((u) => ({
        key: u.slug,
        href: `/use-cases/${u.slug}`,
        icon: safeIcon(u.designIcon, 'target'),
        label: 'Use case',
        title: u.shortName || u.name,
        text: u.pageTitle || u.lead,
      }))
    case 'resources':
      return (await getResources()).slice(0, limit).map((r) => ({
        key: `${r.type}-${r.slug}`,
        href: `/resources/${r.type}/${r.slug}`,
        icon: RESOURCE_ICON[r.type] ?? 'file-text',
        label: RESOURCE_LABEL[r.type] ?? 'Resource',
        title: r.title,
        text: r.summary,
      }))
    case 'blog':
      return (await getLatestBlogPosts()).slice(0, limit).map((p) => ({
        key: p.slug,
        href: `/blog/${p.slug}`,
        icon: 'file-text',
        label: typeof p.category === 'object' && p.category ? p.category.name : 'Blog',
        title: p.title,
        text: p.excerpt,
      }))
    case 'news':
      return (await getLatestNews()).slice(0, limit).map((n) => ({
        key: n.slug,
        href: `/news/${n.slug}`,
        icon: 'megaphone',
        label: n.category,
        title: n.title,
        text: n.excerpt,
      }))
    case 'legal':
      return (await getLegalDocs()).slice(0, limit).map((d) => ({
        key: d.slug,
        href: `/legal/${d.slug}`,
        icon: legalIcon(d),
        label: '',
        title: d.title,
        text: d.description,
        note: d.lastUpdated ? `Last updated ${formatDate(d.lastUpdated)}` : undefined,
        more: 'Read',
      }))
    default:
      return []
  }
}

export async function CollectionListSection({ block: b, ctx }: P<CollectionListBlock>) {
  const limit = b.limit ?? 3

  if (b.source === 'docs') {
    const topics = (await getDocTopics()).slice(0, limit)
    if (!topics.length) return null
    return (
      <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
        <Head head={b.head} ctx={ctx} />
        <ul className="ws-cells ws-cells--open ws-cols-4 ws-topiclinks">
          {topics.map((t) => (
            <li key={t.section.slug}>
              <SmartLink href={t.href}>
                <Icon name={sectionIcon(t.section)} size={20} />
                <span>{t.section.title}</span>
                <span className="ws-topiclinks__n">
                  {t.count} {t.count === 1 ? 'guide' : 'guides'}
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </Section>
    )
  }

  const items = await listItems(b.source, limit)
  const extras: Item[] = (b.extraCards ?? []).map((c, i) => ({
    key: `extra-${c.id ?? i}`,
    href: c.href,
    icon: safeIcon(c.icon, 'arrow-right'),
    label: c.label ?? '',
    title: c.title,
    text: c.text,
    more: c.linkLabel || 'Read more',
  }))
  const all = [...items, ...extras]
  if (!all.length) {
    if (!b.emptyText || !hasHead(b.head)) return null
    return (
      <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
        <Split head={b.head} ctx={ctx}>
          <p className="ws-lead">{b.emptyText}</p>
        </Split>
      </Section>
    )
  }
  // When the list opens the page its heading is the h1, so cards are h2.
  const H = ctx.first ? 'h2' : 'h3'
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      <ul className="ws-cells ws-cells--open ws-cols-3 ws-others">
        {all.map((it) => (
          <li key={it.key}>
            <SmartLink href={it.href} className="ws-team">
              <span className="ws-team__icon">
                <Icon name={it.icon} size={24} />
              </span>
              {it.label && <span className="ws-team__role">{it.label}</span>}
              <H className={ctx.first ? 'ws-h4' : 'ws-h3'}>{it.title}</H>
              {it.text && <p className="ws-small">{it.text}</p>}
              {it.note && <p className="ws-small ws-muted">{it.note}</p>}
              <span className="ws-more">
                {it.more ?? 'Read more'} <Icon name="arrow-right" size={16} />
              </span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}

// ── Pricing and contact ─────────────────────────────────────────────────

export function PricingPlansSection({ block: b, ctx }: P<PricingPlansBlock>) {
  const plans = (b.plans ?? []).map((p) => ({
    name: p.name,
    monthly: typeof p.monthlyPrice === 'number' ? p.monthlyPrice : null,
    featured: Boolean(p.featured),
    blurb: p.blurb,
    users: p.users,
    features: (p.features ?? []).map((f) => f.text),
    cta: p.cta?.href && p.cta.label ? { label: p.cta.label, href: p.cta.href } : null,
  }))
  return (
    <Section settings={b.settings} className="ws-pricing-head" labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} center />
      <Plans plans={plans} annualDiscount={b.annualDiscount ?? 0} heading={itemHeading(b.head, ctx)} />
      {b.note && <p className="ws-small ws-plans__note">{b.note}</p>}
    </Section>
  )
}

export function PricingCompareSection({
  block: b,
  ctx,
  featuredPlan,
}: P<PricingCompareBlock> & { featuredPlan?: string }) {
  const names = (b.planNames ?? []).map((n) => n.text)
  const featured = names.findIndex((n) => n === featuredPlan)
  const us = (i: number) => (i === featured ? 'ws-compare__us' : undefined)
  return (
    <Section settings={b.settings} labelledBy={labelId(b.head, ctx)}>
      <Head head={b.head} ctx={ctx} />
      <div className="ws-compare ws-plancmp" role="region" aria-label="Plan comparison" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <span className="rv-visually-hidden">Feature</span>
              </th>
              {names.map((n, i) => (
                <th key={n} scope="col" className={us(i)}>
                  {n}
                </th>
              ))}
            </tr>
          </thead>
          {(b.groups ?? []).map((g) => (
            <tbody key={g.id ?? g.group}>
              <tr className="ws-plancmp__group">
                <th scope="colgroup" colSpan={names.length + 1}>
                  {g.group}
                </th>
              </tr>
              {(g.rows ?? []).map((r) => (
                <tr key={r.id ?? r.name}>
                  <th scope="row">{r.name}</th>
                  {names.map((n, i) => {
                    const v = (r.values ?? [])[i]?.value?.trim() ?? ''
                    return (
                      <td key={n} className={us(i)}>
                        {v.toLowerCase() === 'yes' ? (
                          <Icon name="check" size={16} className="ws-compare__yes" label="Included" />
                        ) : v.toLowerCase() === 'no' || v === '' ? (
                          <Icon name="minus" size={16} className="ws-compare__no" label="Not included" />
                        ) : (
                          v
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </Section>
  )
}

export async function ContactFormSection({ block: b, ctx }: P<ContactFormBlock>) {
  const steps = b.steps ?? []
  const channels = b.channels ?? []
  const [site, emails] = await Promise.all([getSiteText(), getSiteEmails()])
  // The block's own form text wins; empty fields keep the site-wide wording.
  const o = b.form ?? {}
  const forms: FormText = {
    ...site.forms,
    contact: withDefaults(site.forms.contact, { ...o, teams: (o.teams ?? []).map((t) => t.text) }),
  }
  const sales = channels.find((c) => c.value.includes('@'))?.value ?? emails.contact
  const head = b.head
  return (
    <Section settings={b.settings} className="ws-contact" wrapClassName="ws-split" labelledBy={labelId(head, ctx)}>
      <div className="ws-head">
        {head?.eyebrow && <p className="ws-eyebrow">{head.eyebrow}</p>}
        {head?.title && (
          <Title id={`${ctx.id}-title`} first={ctx.first}>
            {head.title}
          </Title>
        )}
        {head?.lead && <p className="ws-lead">{head.lead}</p>}
        {steps.length > 0 && (
          <ol className="ws-contact__steps">
            {steps.map((s, i) => (
              <li key={s.id ?? s.text}>
                <span>{i + 1}</span>
                {s.text}
              </li>
            ))}
          </ol>
        )}
        {channels.length > 0 && (
          <dl className="ws-contact__ways">
            {channels.map((c) => (
              <div key={c.id ?? c.label}>
                <dt>{c.label}</dt>
                <dd>{c.href ? <SmartLink href={c.href}>{c.value}</SmartLink> : c.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="ws-contact__form">
        <ContactForm successPath={b.successPath} salesEmail={sales} text={forms} />
      </div>
    </Section>
  )
}


/** The beta sign-up: heading and steps on one side, the form on the other. */
export async function SignupFormSection({ block: b, ctx }: P<SignupFormBlock>) {
  const steps = b.steps ?? []
  const [site, emails] = await Promise.all([getSiteText(), getSiteEmails()])
  const forms: FormText = { ...site.forms, signup: withDefaults(site.forms.signup, b.form) }
  const head = b.head
  return (
    <Section settings={b.settings} className="ws-contact" wrapClassName="ws-split" labelledBy={labelId(head, ctx)}>
      <div className="ws-head">
        {head?.eyebrow && <p className="ws-eyebrow">{head.eyebrow}</p>}
        {head?.title && (
          <Title id={`${ctx.id}-title`} first={ctx.first}>
            {head.title}
          </Title>
        )}
        {head?.lead && <p className="ws-lead">{head.lead}</p>}
        {steps.length > 0 && (
          <ol className="ws-contact__steps">
            {steps.map((s, i) => (
              <li key={s.id ?? s.text}>
                <span>{i + 1}</span>
                {s.text}
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="ws-contact__form">
        <SignupForm text={forms} salesEmail={emails.contact} />
      </div>
    </Section>
  )
}

/** A short "done" message, such as the page after the contact form. */
export function ConfirmationSection({ block: b, ctx }: P<ConfirmationBlock>) {
  const titleId = `${ctx.id}-title`
  return (
    <Section settings={b.settings} labelledBy={titleId}>
      <div className="ws-sent" role="status">
        <span className="ws-sent__icon">
          <Icon name="check" size={24} />
        </span>
        {ctx.first ? (
          <h1 id={titleId} className="ws-h2">
            {b.title}
          </h1>
        ) : (
          <h2 id={titleId} className="ws-h2">
            {b.title}
          </h2>
        )}
        {b.text && <p className="ws-body">{b.text}</p>}
        {b.link?.href && b.link.label && (
          <SmartLink className="ws-more" href={b.link.href}>
            {b.link.label} <Icon name="arrow-right" size={16} />
          </SmartLink>
        )}
      </div>
    </Section>
  )
}
