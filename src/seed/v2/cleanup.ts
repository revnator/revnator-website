/**
 * Content clean-up for the v2 launch. Runs after the v2 content load, on
 * every database, and is safe to run twice: each rule only changes text that
 * still holds the old wording.
 *
 * 1. Modules take their v2 names, order and SEO title and description, and
 *    lose the "facts" figures. The one-time load kept the v1 names ("Contact
 *    Intelligence", "AI Sales Pipeline"); the owner asked for the v2 names
 *    everywhere. Use cases take the v2 order.
 * 2. Blog posts, doc sections, doc pages and news get the editorial and
 *    positioning pass (src/seed/v2/editorial.ts): no "Sales OS", Revnator's
 *    "AI SDR" is Revenue Intelligence, current module names, the early-access
 *    offer instead of trials, sentence case, and the eight "sales operating
 *    system" posts move to their new slugs (redirects.ts).
 * 3. Unverified figures come out of the same content (FIGURE_EDITS): market
 *    statistics, reply-rate promises, competitor prices and the old plan
 *    prices. Worked examples (pipeline maths, commission plans) and rules of
 *    thumb stay. Two posts built on cost estimates go back to draft, and the
 *    unpublished research reports lose their figure findings.
 */
import type { CollectionSlug, Payload, PayloadRequest } from 'payload'

import { fixBody, fixTitle } from '../../scripts/editorial-text'
import { fixPositioning } from '../../scripts/positioning-text'
import { EDITORIAL_COLLECTIONS, TO_DRAFT, fixDoc } from './editorial'
import featuresRaw from './features.json'
import useCasesRaw from './usecases.json'
import { metaDescription, moduleSlug } from './load'

type Log = (message: string) => void
const ctx = { disableRevalidate: true }

// ── Figures ─────────────────────────────────────────────────────────────

/**
 * Exact rewrites for unverified figures, written against the v1 text. Each
 * pair is found as an exact substring. They run after the editorial pass, so
 * each one is also tried in the form that pass leaves it in (dashes turned
 * into commas, sentence case).
 */
export const FIGURE_EDITS: [string, string][] = [
  // cold-email-playbook-templates
  ['A note on the numbers up front. The 30%-plus reply rates referenced here are achievable, but', 'A note up front. Strong reply rates are achievable, but'],
  ['How AI personalization takes these from 15% to 30%+ reply rates', 'How AI personalization lifts reply rates'],
  ['A solid template sent generically to a list might earn a 10 to 15% reply rate. The same template, genuinely personalized to each recipient, can clear 30%.', 'A solid template sent generically to a list earns a modest reply rate. The same template, genuinely personalized to each recipient, does far better.'],
  [', and reply rates settled in the mid-teens.', ', and reply rates stayed flat.'],
  ['and the 30%-plus reply rate stops being a headline and becomes a number you can plan around', 'and a strong reply rate stops being a hope and becomes something you can plan around'],
  ['12 Templates That Get 30%+ Reply Rates', '12 Templates That Get Replies'],
  ['12 Cold Email Templates for 30%+ Reply Rates', '12 Cold Email Templates That Get Replies'],
  ['Get 30%+ reply rates with a tested cold email playbook', 'Get more replies with a structured cold email playbook'],
  ['12 proven cold email templates', '12 cold email templates'],
  [' Tested across 100,000+ sends with real reply rate data.', ' Each one comes with the reasoning that makes it work.'],
  ["It's the highest-converting outbound channel for B2B when done right. Here's the system that books 15+ meetings per month.", "Done right, it is one of the strongest outbound channels for B2B. Here's a system for booking meetings from it every week."],
  // cold-email-deliverability-guide
  ['while quietly losing 40% of their sends to spam', 'while quietly losing a large share of their sends to spam'],
  // best-crm-small-sales-teams
  ['deciding which 90% of the product to turn off', 'deciding which parts of the product to turn off'],
  // why-sales-team-hates-crm
  ['67% of sales reps say their CRM slows them down. ', 'Many sales reps feel their CRM slows them down. '],
  // follow-up-email-guide
  ['Roughly 80% of sales require five or more follow-ups to close. And roughly half of sales reps stop after a single follow-up.', 'Most deals need several follow-ups to close. Yet many reps stop after a single follow-up.'],
  ['80% of sales require 5+ follow-ups, but most reps stop after 1.', 'Most deals need several follow-ups, but many reps stop after one.'],
  // pipeline-coverage-ratio
  ['The logic is straightforward: typical B2B win rates run roughly 20 to 33 percent, and 3x to 4x coverage is what you need so that a normal win rate still clears quota.', 'The logic is straightforward: if you win roughly one deal in three or four, 3x to 4x coverage is what you need for a normal win rate to still clear quota.'],
  // what-is-crm-guide
  ['Reps spent 30% or more of their time entering data', 'Reps spent a large share of their time entering data'],
  ['endlessly customizable, and costs $75–300 per user per month.', 'endlessly customizable, and expensive per user.'],
  [' ($100/user/month)', ''],
  [' ($100+/user)', ''],
  [' ($100/user)', ''],
  [' ($49/user)', ''],
  [' ($15/user)', ''],
  [' ($12/user)', ''],
  ['locked behind a $200/month enterprise tier', 'locked behind an enterprise tier'],
  ['not a 3x markup through the CRM vendor', 'not a markup through the CRM vendor'],
  ['Salesforce Sales Cloud: $75–300/user/month. HubSpot Sales Hub Professional: $90/user/month. Stack on', 'Start with Salesforce Sales Cloud or HubSpot Sales Hub. Stack on'],
  [", and you're looking at $340+ per user per month for a complete sales operation.", ', and you are paying for five or more subscriptions per user for a complete sales operation.'],
  ["For a 10-person sales team, that's $40,000+ per year just on software — before", 'For a 10-person sales team, that adds up to a large annual software bill — before'],
  ['are bringing this down to $29–99/user/month for the complete stack. The same 10-person team pays $3,500–12,000/year instead of $40,000+. That', 'replace that stack with one subscription. That'],
  // how-to-choose-crm-b2b
  ['The average B2B sales team uses roughly 20% of the features in their CRM. The other 80% is paid-for surface area that nobody opens.', 'Most B2B sales teams use a small share of the features in their CRM. The rest is paid-for surface area that nobody opens.'],
  // sales-os-for-startups
  ['The $0 Sales Stack - What You Can Do on Free Tiers', 'The Free-Tier Sales Stack - What You Can Do Without Paying'],
  ['at a realistic 3 to 5 percent positive-reply-to-meeting conversion', 'at an assumed 3 to 5 percent positive-reply-to-meeting conversion'],
  ['on one platform for $0-59/month.', 'on one platform, starting on the free plan.'],
  // cost-of-not-having-sales-os
  ['Research on knowledge work consistently puts the productivity loss from constant context switching at 30 to 40 percent. Apply the conservative end - 30 percent - to a sales team. If you pay a rep a fully loaded cost of 100,000 dollars a year, you are losing 30,000 dollars of that rep\'s capacity to tab-switching. Across ten reps, that is 300,000 dollars of capacity evaporating annually', 'Constant context switching costs knowledge workers a real share of their working day. Apply that to a sales team: every hour a rep spends moving between tabs is an hour of paid capacity that never reaches a buyer. Across ten reps, that is a large amount of capacity evaporating every year'],
  ['Tool sprawl costs the average 10-person sales team $43,000/year in subscriptions alone. Add lost productivity and you\'re looking at $200,000+ in hidden costs.', 'Tool sprawl costs a sales team far more than its subscriptions. Add lost productivity and slow follow-up, and the hidden cost is larger than the bill.'],
  ['Why tool sprawl costs a 10-person team $200,000+ a year.', 'Why tool sprawl costs more than the subscriptions.'],
  // why-b2b-teams-need-sales-os
  ['Studies of knowledge work consistently put the productivity loss from constant context switching in the range of 30 to 40 percent. For a sales rep', 'Constant context switching costs knowledge workers a real share of their working day. For a sales rep'],
  ['Reason 4: Total Software Cost Drops 70 to 90 Percent', 'Reason 4: Total Software Cost Drops'],
  ['and the difference is not marginal - it is a 70 to 90 percent reduction in direct software spend.', 'and the difference in direct software spend is not marginal.'],
  [', the annual saving runs into tens of thousands of dollars.', ', the annual saving is substantial.'],
  // cold-calling-script-2026
  ["Here's the 3-minute script framework that turns 5% connect rates into 15% meeting rates.", "Here's a 3-minute script framework that turns more connected calls into meetings."],
  // email-bounce-rate-guide
  ['and B2B contact data is widely estimated to go stale at roughly 25 to 30 percent per year.', 'and B2B contact data goes stale quickly.'],
  // b2b-buyer-journey-2026
  ['Self-Serve Research: The 70% That Happens Without You', 'Self-Serve Research: The Part That Happens Without You'],
  ['The widely cited figure — that roughly 70 percent of the buyer journey is complete before a buyer talks to sales — is not a slogan, it is', 'That most of the buyer journey is complete before a buyer talks to sales is not a slogan. It is'],
  ['70% of the buyer journey happens before they talk to sales.', 'Most of the buyer journey happens before they talk to sales.'],
  // multi-channel-outbound-guide
  ['and calling book 3x more meetings.', 'and calling book more meetings.'],
  ['and calling to book 3x more meetings.', 'and calling to book more meetings.'],
  // sales-email-open-rates
  ['The average cold email open rate is 24%. Top performers hit 50%+. ', 'Cold email open rates vary widely. '],
  // customer-retention-strategies-b2b
  ['Acquiring a customer costs 5x more than keeping one.', 'Acquiring a customer costs far more than keeping one.'],
  ['10 proven B2B customer retention strategies', '10 B2B customer retention strategies'],
  // sales-territory-planning
  ['Bad territory design causes 70% of quota misses.', 'Bad territory design is behind many quota misses.'],
  // warm-email-vs-cold-email
  ['The numbers tell the story bluntly. A well-run cold email campaign — clean list, tight targeting, sharp copy — typically lands somewhere around a 5 to 8 percent reply rate. Average campaigns do worse, often 1 to 3 percent.', 'The difference is blunt. Even a well-run cold email campaign — clean list, tight targeting, sharp copy — gets replies from a small share of recipients, and average campaigns do worse.'],
  ['routinely produces reply rates of 25 to 40 percent, and referral-based warm emails can climb even higher.', 'routinely produces several times the replies, and referral-based warm emails do better still.'],
  ['Cold emails get 5% reply rates. Warm emails get 30%+. ', 'Warm emails get far more replies than cold ones. '],
  // sales-coaching-guide
  ['The case for coaching is not sentimental — it is in the numbers. Teams with consistent, structured coaching routinely show win rates around 25 percent higher than teams that leave reps to figure it out alone.', 'The case for coaching is not sentimental. Teams with consistent, structured coaching win more often than teams that leave reps to figure it out alone.'],
  // cost-of-bad-sales-hire
  ['A bad sales hire costs $115,000+ in salary, ramp, and lost opportunity.', 'A bad sales hire costs far more than the salary once ramp time and lost opportunity are counted.'],
  ['A bad sales hire costs $115,000+.', 'A bad sales hire costs far more than the salary.'],
  // competitor-battle-cards
  ['In most B2B markets, well over half of deals involve a competitor at some point — surveys consistently put the figure around 68 percent of reps regularly encountering competitors in their deals. If competition shows up in two out of three deals, then', 'In most B2B markets, a large share of deals involve a competitor at some point. If competition shows up in most of your deals, then'],
  // sales-email-open-rates, sales-email-signature-guide, cost-of-bad-sales-hire
  ['tends to land around thirty-five percent on average, because', 'tends to do better, because'],
  ['More than half of B2B email is now opened on a phone, which means', 'A lot of B2B email is now opened on a phone, which means'],
  ['The headline figure for a failed mid-level sales hire often lands north of 115,000 dollars, and the components', 'The cost of a failed mid-level sales hire is far higher than the salary, and the components'],
  ['a fraction of the 300-plus dollars the fragmented stack costs', 'a fraction of what the fragmented stack costs'],
  // docs: billing-plans (prices as on the v2 pricing page; early access, no trial)
  ['Starter — $29 per user per month', 'Starter — $15 per user per month'],
  ['Growth — $59 per user per month', 'Growth — $31 per user per month'],
  ['Scale — $99 per user per month', 'Pro — $55 per user per month'],
  ['Paid plans come with a 14-day free trial, and choosing annual billing saves 20% over monthly.', 'Revnator is in early access: sign up for the beta to start. When paid plans open, annual billing saves 20% over monthly.'],
]

type Edit = { from: string; to: string }

/** Every form an edit can appear in: as written, and after the body or title rules. */
const forms = (title: boolean): Edit[] => {
  const out: Edit[] = []
  const seen = new Set<string>()
  for (const [from, to] of FIGURE_EDITS) {
    const variants: Edit[] = [
      { from, to },
      title
        ? { from: fixPositioning(fixTitle(from)), to: fixPositioning(fixTitle(to)) }
        : { from: fixPositioning(fixBody(from)), to: fixPositioning(fixBody(to)) },
    ]
    for (const v of variants) {
      if (seen.has(v.from) || v.from === v.to) continue
      seen.add(v.from)
      out.push(v)
    }
  }
  return out
}
const BODY_FORMS = forms(false)
const TITLE_FORMS = forms(true)

/** Edits that matched at least once in this run (for the report). */
export const figureMatched = new Set<string>()

/**
 * Sentences where running the editorial pass in one go on the v1 text ends
 * slightly differently from the reviewed text on the personal branch (which
 * got the pass in two rounds). Keyed by the one-go result.
 */
const PARITY_EDITS: [string, string][] = [
  ["Revnator includes lead capture forms with AI hot-lead scoring, team chat, and Revenue Intelligence as native modules.",
   "Revnator includes lead capture forms with AI hot-lead scoring, team chat, and built-in Revenue Intelligence as native modules."],
  ["Revnator is built with intelligence in every module from the first line of code: AI in all twelve modules, included on every plan, BYOAI across six providers, and self-hostable via Ollama.",
   "Revnator was built this way from the first line of code: intelligence in all twelve modules, BYOAI across six providers, and self-hostable via Ollama."],
  ["It ships twelve native modules: Contact intelligence with AI lead scoring on every contact, Account intelligence for ABM with health scores, Sequences that personalize each email at send time, a pipeline with win-probability scoring and automatic at-risk flagging, tasks and missions, Calendar and booking with public booking pages, team chat, Revenue Intelligence, lead capture forms, Reports and dashboards, Integrations, API and MCP, and Social publishing.",
   "It ships twelve native modules on one record, grouped by capability: contact intelligence with AI lead scoring, account intelligence with health scores and lead capture forms (Data); sequences that personalize each email at send time, tasks and missions, calendar and booking, team chat and social publishing (Operations); a pipeline with win-probability scoring and at-risk alerts, and reports (Analytics); Revenue Intelligence (Intelligence); and integrations, a public API and an MCP server (Integration)."],
  ["Revnator, for example, ships twelve modules in one platform: Contact intelligence with AI lead scoring on every contact, Account intelligence built for ABM, Sequences that personalize each email at send time, a pipeline with win-probability scoring, tasks and missions, Calendar and booking with public booking pages, team chat, Revenue Intelligence, lead capture forms, Reports and dashboards, Integrations, API and MCP, and Social Media.",
   "Revnator, for example, ships twelve modules on one record, grouped by capability: contact intelligence with AI lead scoring, account intelligence built for ABM and lead capture forms (Data); sequences that personalize each email at send time, tasks and missions, calendar and booking with public booking pages, team chat and social publishing (Operations); a pipeline with win-probability scoring and reports (Analytics); Revenue Intelligence (Intelligence); and integrations, a public API and an MCP server (Integration)."],
  [', What built-in intelligence actually means', ', what built-in intelligence actually means'],
  ['This is What built-in intelligence means', 'This is what built-in intelligence means'],
  ['There is also Revenue Intelligence you can summon', 'There is also built-in Revenue Intelligence you can summon'],
]

/** Apply the figure and parity edits to one string. */
export function removeFigures(text: string, title = false): string {
  let out = text
  for (const { from, to } of title ? TITLE_FORMS : BODY_FORMS) {
    if (out.includes(from)) {
      out = out.split(from).join(to)
      figureMatched.add(from)
    }
  }
  if (!title) for (const [from, to] of PARITY_EDITS) if (out.includes(from)) out = out.split(from).join(to)
  return out
}

/**
 * Posts built on unverified cost estimates for other vendors' stacks. They go
 * back to draft until they are rewritten; an editor can republish them in the
 * admin. No other post links to them. Matched by old and new slug.
 */
export const UNPUBLISH_POSTS = [
  'sales-stack-cost-breakdown',
  'cost-of-not-having-sales-os',
  'cost-of-not-having-a-revenue-operating-system',
]

// ── Database pass ───────────────────────────────────────────────────────

type Feature = { slug: string; name: string; lead: string }
type UseCase = { slug: string }
const features = featuresRaw as Feature[]
const useCases = useCasesRaw as UseCase[]

export type CleanupOptions = { req?: Partial<PayloadRequest>; log?: Log; dryRun?: boolean }

async function cleanModules(payload: Payload, { req, log = () => {}, dryRun }: CleanupOptions) {
  for (const [i, f] of features.entries()) {
    const slug = moduleSlug(f.slug)
    const [doc] = (await payload.find({ collection: 'modules', where: { slug: { equals: slug } }, limit: 1, depth: 0, req })).docs
    if (!doc) continue
    const data = {
      name: f.name,
      order: i + 1,
      facts: [],
      meta: { ...(doc.meta ?? {}), title: f.name, description: metaDescription(f.lead) },
    }
    const differs =
      doc.name !== data.name ||
      doc.order !== data.order ||
      (doc.facts?.length ?? 0) > 0 ||
      doc.meta?.title !== data.meta.title ||
      doc.meta?.description !== data.meta.description
    if (!differs) continue
    if (doc.name !== f.name) log(`modules/${slug}: name "${doc.name}" → "${f.name}"`)
    if (!dryRun) await payload.update({ collection: 'modules', id: doc.id, data, context: ctx, depth: 0, req })
  }
  for (const [i, u] of useCases.entries()) {
    const [doc] = (await payload.find({ collection: 'use-cases', where: { slug: { equals: u.slug } }, limit: 1, depth: 0, req })).docs
    if (!doc || doc.order === i + 1) continue
    if (!dryRun) await payload.update({ collection: 'use-cases', id: doc.id, data: { order: i + 1 }, context: ctx, depth: 0, req })
  }
}

async function cleanLongForm(payload: Payload, { req, log = () => {}, dryRun }: CleanupOptions) {
  for (const collection of EDITORIAL_COLLECTIONS) {
    const { docs } = await payload.find({ collection, limit: 0, pagination: false, depth: 0, req })
    let n = 0
    for (const raw of docs) {
      const doc = raw as unknown as Record<string, unknown> & { id: number }
      const data = fixDoc(doc, collection, removeFigures)
      const slugs = [String(doc.slug), String(data.slug ?? doc.slug)]
      const toDraft =
        doc.status === 'published' &&
        ((TO_DRAFT[collection] ?? []).some((s) => slugs.includes(s)) ||
          (collection === 'blog-posts' && UNPUBLISH_POSTS.some((s) => slugs.includes(s))))
      if (toDraft) {
        data.status = 'draft'
        log(`${collection}/${doc.slug}: back to draft`)
      }
      if (data.slug) log(`${collection}/${doc.slug}: slug → ${data.slug}`)
      if (!Object.keys(data).length) continue
      n++
      if (!dryRun) {
        await payload.update({
          collection: collection as CollectionSlug,
          id: doc.id,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any -- generic patch across four collections
          data: data as any,
          context: ctx,
          depth: 0,
          req,
        })
      }
    }
    log(`${collection}: ${n} of ${docs.length} ${dryRun ? 'would change' : 'updated'}`)
  }
}

/** Research findings with unverified figures (the reports are unpublished, but the data should not carry them). */
async function cleanResources(payload: Payload, { req, log = () => {}, dryRun }: CleanupOptions) {
  const { docs } = await payload.find({ collection: 'resources', limit: 0, pagination: false, depth: 0, req })
  for (const r of docs) {
    const findings = (r.findings ?? []) as { value?: string | null; label?: string | null }[]
    const keep = findings.filter((f) => !/\d/.test(`${f.value ?? ''}${f.label ?? ''}`))
    if (keep.length === findings.length) continue
    log(`resources/${r.slug}: removed ${findings.length - keep.length} findings with figures`)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (!dryRun) await payload.update({ collection: 'resources', id: r.id, data: { findings: keep } as any, context: ctx, depth: 0, req })
  }
}

/** Apply the launch clean-up. See the top of this file. */
export async function applyLaunchCleanup(payload: Payload, options: CleanupOptions = {}): Promise<void> {
  await cleanModules(payload, options)
  await cleanLongForm(payload, options)
  await cleanResources(payload, options)
  const unmatched = FIGURE_EDITS.map(([from]) => from).filter((from) => !figureMatched.has(from) && !figureMatched.has(fixPositioning(fixBody(from))) && !figureMatched.has(fixPositioning(fixTitle(from))))
  if (unmatched.length) options.log?.(`figure edits with no match (already applied, or text differs): ${unmatched.length}`)
}
