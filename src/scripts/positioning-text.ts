/**
 * Positioning rules for the long-form content, applied by editorial-v2.ts
 * after the text rules in editorial-text.ts. Kept free of Payload so they can
 * be tested on their own.
 *
 * - The category is the revenue operating system (PRODUCT.md, "Say"). The
 *   v1 "sales operating system" posts get new titles, slugs and tags; the old
 *   slugs redirect (redirects.ts).
 * - Claims match the current offer: Revenue Intelligence comes with the Pro
 *   plan (src/seed/v2/pricing.ts), the Free plan covers 100 contacts, and in
 *   the beta the team sets up the workspace with you (/get-started). Nothing
 *   says "start free", "try for free" or "self-serve setup in minutes".
 * - Revnator is never presented as an AI SDR, including in the posts that
 *   discuss AI SDRs as a category.
 * - Module names are the current ones.
 * - Repairs for defects left by the first editorial pass ("sDRs",
 *   "an daily briefing", "What actually means").
 *
 * Exact replacements match the text as the first pass left it, so a second
 * run finds nothing to change.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- String.replace passes mixed argument types
type Replacer = string | ((match: string, ...rest: any[]) => string)

// ── Posts that change identity ──────────────────────────────────────────

export type PostMeta = { slug: string; title: string; metaTitle: string; metaDescription: string; excerpt: string; tags: string[] }

/** Keyed by the v1 slug. The redirects in redirects.ts use the same pairs. */
export const POSTS: Record<string, PostMeta> = {
  'what-is-a-sales-operating-system': {
    slug: 'what-is-a-revenue-operating-system',
    title: 'What is a revenue operating system? The guide for 2026',
    metaTitle: 'What is a revenue operating system?',
    metaDescription:
      'A revenue operating system puts contacts, outreach, pipeline, scheduling and reporting on one record. What it is, how it differs from a CRM, how to choose one.',
    excerpt:
      'A revenue operating system runs marketing, sales and operations on one record, in place of a disconnected CRM, sequencer and spreadsheets. Here is what it is and how to choose one.',
    tags: ['Revenue operating system', 'RevOps', 'CRM', 'Guide'],
  },
  'how-to-build-sales-operating-system': {
    slug: 'how-to-build-a-revenue-operating-system',
    title: 'How to build a revenue operating system from scratch',
    metaTitle: 'How to build a revenue operating system in 9 steps',
    metaDescription:
      'Build a revenue operating system from scratch in 9 steps: process, contacts, pipeline, sequences, booking, reports and team onboarding.',
    excerpt:
      'A step-by-step guide to setting up one revenue system for your B2B team: from contacts and pipeline to sequences, booking and reports.',
    tags: ['Revenue operating system', 'RevOps', 'How to', 'Guide'],
  },
  'best-sales-operating-systems-2026': {
    slug: 'best-revenue-platforms-2026',
    title: 'The 7 best revenue platforms in 2026 (honest comparison)',
    metaTitle: 'The 7 best revenue platforms in 2026, compared',
    metaDescription:
      'An honest comparison of seven revenue platforms in 2026: module coverage, intelligence, pricing and the team size each one suits best.',
    excerpt:
      'We compared seven platforms on module coverage, intelligence, pricing and ideal team size. Here is which one fits your team.',
    tags: ['Revenue operating system', 'Comparison', 'Tools', '2026'],
  },
  'sales-os-vs-crm': {
    slug: 'revenue-operating-system-vs-crm',
    title: 'Revenue operating system vs CRM: why teams are switching',
    metaTitle: 'Revenue operating system vs CRM: the difference',
    metaDescription:
      'A CRM stores data; a revenue operating system runs the work. The seven differences that matter, and how to tell which one your team needs.',
    excerpt:
      'A CRM stores your data. A revenue operating system runs the work across marketing, sales and operations. Here is why the difference matters and which one your team needs.',
    tags: ['Revenue operating system', 'CRM', 'Comparison', 'Guide'],
  },
  'why-b2b-teams-need-sales-os': {
    slug: 'why-b2b-teams-need-a-revenue-operating-system',
    title: 'Why every B2B team needs a revenue operating system',
    metaTitle: 'Why every B2B team needs a revenue operating system',
    metaDescription:
      'A revenue operating system solves what training and hiring cannot: unified data, faster speed-to-lead, higher productivity and lower cost. Here is why.',
    excerpt:
      "Your team doesn't have a performance problem. It has a tools problem. Here is why a revenue operating system solves what training, hiring and motivation can't.",
    tags: ['Revenue operating system', 'B2B', 'RevOps', 'Productivity'],
  },
  'sales-os-for-startups': {
    slug: 'revenue-operating-system-for-startups',
    title: "A revenue operating system for startups: the founder's guide",
    metaTitle: 'A revenue operating system for startups',
    metaDescription:
      'Skip the enterprise CRM and the tool sprawl. How a lean founder runs revenue on one platform, beginning on the Free plan and growing into paid plans.',
    excerpt:
      "You don't need Salesforce or five tools. Here is how a founder can run marketing, sales and follow-up on one platform, beginning on the Free plan.",
    tags: ['Revenue operating system', 'Startups', 'Founders', 'Guide'],
  },
  'ai-native-sales-os-vs-crm-with-ai': {
    slug: 'revenue-platform-vs-crm-with-ai',
    title: 'What makes a revenue platform different from a CRM with AI?',
    metaTitle: 'Revenue platform vs CRM with AI: the difference',
    metaDescription:
      'A revenue platform vs a CRM with bolted-on AI: 5 tests to tell built-in intelligence from a chatbot sidebar, and why bringing your own AI matters.',
    excerpt:
      "Every CRM claims AI now. Here is how to tell intelligence that is built into the platform from a chat window bolted onto a 2015 database.",
    tags: ['AI', 'Revenue operating system', 'CRM'],
  },
  'cost-of-not-having-sales-os': {
    slug: 'cost-of-not-having-a-revenue-operating-system',
    title: 'The true cost of not having a revenue operating system',
    metaTitle: 'The true cost of not having a revenue platform',
    metaDescription:
      'The real cost of tool sprawl: subscriptions, lost productivity, slow follow-up and admin overhead. Why it costs a 10-person team $200,000+ a year.',
    excerpt:
      "Tool sprawl costs the average 10-person team $43,000 a year in subscriptions alone. Add lost productivity and you're looking at $200,000+ in hidden costs.",
    tags: ['Revenue operating system', 'ROI', 'Cost', 'Tools'],
  },
}

/** Other posts whose meta fields carry the old category or were cut short. */
export const META: Record<string, Partial<PostMeta>> = {
  'what-is-crm-guide': {
    metaDescription:
      "CRM has evolved from a contact database to a revenue operating system. Here's what modern CRM looks like and why many teams are still on 2015-era software.",
  },
}

export const findPost = (slug: string): PostMeta | undefined =>
  POSTS[slug] ?? Object.values(POSTS).find((p) => p.slug === slug)

/** Tags across every post. */
export function fixTags(tags: string[]): string[] {
  const out = tags
    .map((t) => (/^sales os$/i.test(t) ? 'Revenue operating system' : t))
    .filter((t) => !/^AI[- ]native$/i.test(t))
  return out.filter((t, i) => out.indexOf(t) === i)
}

// ── Exact replacements ──────────────────────────────────────────────────

const PRO = 'Revenue Intelligence comes with the Pro plan'
const FREE = 'the Free plan covers up to 100 contacts'

/** Sentence or phrase as the first pass left it → the replacement. */
export const EXACT: [string, string][] = [
  // AI SDR as a category: the topic stays, Revnator is not one.
  ['That is the right shape for an AI SDR for the overwhelming majority of teams.', 'That is the right shape for AI at the top of the funnel for most teams.'],
  ['The most practical form of an AI SDR for most teams is an embedded assistant,', 'For most teams, the most practical form of AI at the top of the funnel is an embedded assistant,'],
  [
    'If you want to feel what an AI SDR does when it makes your reps better instead of trying to be them, that is the place to start.',
    'Revnator is not an AI SDR. It is the revenue operating system your team works in, with intelligence that makes your reps better instead of trying to replace them.',
  ],
  ['Revenue Intelligence comes with the Pro plan, including the free tier of up to 100 contacts, and setup takes minutes.', `${PRO}.`],

  // The headline is the system, not AI.
  ['AI is the reason the revenue platform exists as a category.', 'Connected data is the reason the revenue operating system exists as a category, and AI is what makes that data useful.'],
  [
    'Not CRM with AI on top, but a sales operating system where AI is the substrate, running through contacts, pipeline, sequences, tasks, meetings, and reports.',
    'Not a CRM with AI on top, but a revenue operating system where every module shares one record and intelligence runs through contacts, pipeline, sequences, tasks, meetings and reports.',
  ],
  ['Means the intelligence is woven through the entire operation, not pinned to a corner of it.', 'Built-in intelligence is woven through the entire operation, not pinned to a corner of it.'],

  // Repairs of the first pass.
  ['a platform is genuinely and it matters', 'a platform has intelligence built in, and it matters'],
  ['Revnator is built from the first line of code: AI in all twelve modules, included on every plan, BYOAI across six providers, and self-hostable via Ollama.', 'Revnator was built this way from the first line of code: intelligence in all twelve modules, BYOAI across six providers, and self-hostable via Ollama.'],
  ['Third, pricing and gating: is Revenue Intelligence comes with the Pro plan, or gated behind', 'Third, pricing and gating: is the intelligence part of a plan, or gated behind'],
  ['with Revenue Intelligence comes with the Pro plan, not gated behind an enterprise tier', 'with Revenue Intelligence on the Pro plan rather than gated behind an enterprise tier'],

  // Plan claims (pricing.ts: Revenue Intelligence is on Pro).
  ['Test 2: is AI on every plan, or gated?', 'Test 2: is AI part of the product, or an add-on?'],
  ['The AI is not gated: it is on every plan.', 'The AI is part of the product, not a separate add-on.'],
  [
    'platforms with intelligence built in include AI on every plan; Revnator includes it on the free tier.',
    `Platforms with intelligence built in price it as part of a plan, not as a separate product. In Revnator, ${PRO}.`,
  ],
  [
    'a revenue platform gives you scoring, reasoning, and action in every module, on every plan, fed by a unified data model: plus BYOAI and self-hosted options that prove the AI is truly yours.',
    'A revenue platform gives you scoring, reasoning and action in every module, fed by a unified data model, plus BYOAI and self-hosted options that prove the AI is truly yours.',
  ],
  [
    'test the architecture, not the marketing, and you can do that for free with up to 100 contacts.',
    'test the architecture, not the marketing: sign up for the beta and try it on your own pipeline.',
  ],
  [
    "Revnator's AI personalizes every email per recipient at send time, on every plan including the free tier, which means",
    "Revnator's Sequences personalize every email per recipient at send time, which means",
  ],
  [
    'Revnator was built around that belief: AI on every plan, BYOAI for cost control, self-hosting for privacy, and AI woven into every module rather than bolted on as an upsell.',
    'Revnator was built around that belief: intelligence woven into every module rather than bolted on as an upsell, BYOAI for cost control and self-hosting for privacy.',
  ],
  [
    'We took the opposite position and include AI on every Revnator plan, including the free one, because AI you have to pay extra for is AI most of your team will never use.',
    'We think intelligence belongs inside the platform rather than sold as a separate add-on on every seat, because AI you have to buy separately is AI most of your team will never use.',
  ],
  ['It can run on a free plan, on your own provider key, or on your own hardware.', 'It can run on your own provider key or on your own hardware.'],
  ['without the hype tax, the free plan supports 100 contacts and sets up in minutes.', 'without the hype tax, sign up for the beta and we will set up a workspace with you.'],
  [
    'Crucially, Revenue Intelligence comes with the Pro plan (including the free tier for up to 100 contacts) rather than gated behind an enterprise upsell.',
    `${PRO} rather than an enterprise upsell, and ${FREE}.`,
  ],
  ['Revnator is in beta and self-serve: setup takes minutes, with a guided CSV import wizard.', 'Revnator is in beta: we set up the workspace with you, with a guided CSV import wizard.'],
  ['Critically, Revenue Intelligence comes with the Pro plan, including the free tier, rather than gated.', `${PRO} rather than as a separate add-on.`],
  ['Setup is self-serve in minutes with a free plan up to 100 contacts.', `Setup is guided during the beta, and ${FREE}.`],
  [
    'That is where Revnator fits: the widest module coverage on this list, AI in every module on every plan, BYOAI and BYO enrichment for full ownership, self-serve setup, and a free plan for up to 100 contacts.',
    'That is where Revnator fits: the widest module coverage on this list, intelligence in every module, BYOAI and BYO enrichment for full ownership, guided setup during the beta, and a Free plan for up to 100 contacts.',
  ],
  [
    'managed credits for those who want simplicity, and Revenue Intelligence comes with the Pro plan including the free tier of up to 100 contacts.',
    'managed credits for those who want simplicity, and Revenue Intelligence on the Pro plan.',
  ],
  [
    'and Revnator includes AI on every plan with no add-on fees, plus BYO enrichment so you pay providers directly with no markup, plus a free plan for up to 100 contacts.',
    'and Revnator has no AI add-on fees (Revenue Intelligence comes with the Pro plan), BYO enrichment so you pay providers directly with no markup, and a Free plan for up to 100 contacts.',
  ],
  [
    'Revnator is a revenue platform that replaces the entire fragmented stack with one platform, one bill, AI on every plan, BYOAI and BYO enrichment for full ownership, and a free plan for up to 100 contacts so you can prove the savings before you spend anything.',
    'Revnator is a revenue operating system that replaces the entire fragmented stack with one platform and one bill, with BYOAI and BYO enrichment for full ownership and a Free plan for up to 100 contacts, so you can prove the savings before you spend anything.',
  ],
  [
    'Revnator is built to be assembled this way: twelve native modules, AI on every plan, self-serve setup, BYOAI and BYO enrichment, and a free plan for up to 100 contacts so you can build and validate the whole thing before spending a dollar.',
    'Revnator is built to be assembled this way: twelve native modules on one record, BYOAI and BYO enrichment, setup we do with you during the beta, and a Free plan for up to 100 contacts so you can build and validate the whole thing before spending a dollar.',
  ],
  ['Start the workspace, follow the nine steps, and run a real revenue platform by Monday.', 'Sign up for the beta, follow the nine steps, and run your revenue on one platform.'],
  ['In a modern revenue platform this takes minutes: sign up, name your workspace, and you are in.', 'In a modern revenue platform this is quick: create the workspace, name it, and you are in. During the beta, we set it up with you.'],
  [
    'an embedded AI assistant on Ctrl+K, and AI scoring included on the free plan, because intelligence',
    'an embedded AI assistant on Ctrl+K, because intelligence',
  ],
  ['you pay providers directly and the intelligence is included on every plan.', `you pay providers directly, and ${PRO} rather than as a separate add-on.`],
  [
    'A modern revenue platform like Revnator is designed for self-serve setup that takes minutes, with a guided CSV import wizard and de-duplication, so a small team can be genuinely operational the same afternoon.',
    'A modern revenue platform like Revnator is designed for a short setup, with a guided CSV import wizard and de-duplication, and during the beta we set up the workspace with you.',
  ],
  ['On gating (the big one) Revenue Intelligence comes with the Pro plan, including the free one.', 'On gating (the big one), Revenue Intelligence comes with the Pro plan rather than as a separate add-on.'],
  [
    'That is Revnator: twelve native modules, AI on every plan with nothing gated, BYOAI and BYO enrichment, self-serve setup, and a free plan for up to 100 contacts.',
    'That is Revnator: twelve native modules, Revenue Intelligence on the Pro plan, BYOAI and BYO enrichment, guided setup during the beta, and a Free plan for up to 100 contacts.',
  ],
  ['AI is on every plan and there is a free tier to start.', `${PRO}, and ${FREE}.`],
  ['AI is on every plan, setup is self-serve, and there is a free tier to start.', `${PRO}, and ${FREE}.`],
  [
    'Revnator deliberately rejects that pattern by including AI features on every plan, including the free one, because AI is core value, not a luxury upsell.',
    `Revnator does not sell AI as a separate add-on: ${PRO}.`,
  ],
  [
    'Choose Revnator if you are a sales-led team that wants one unified, affordable platform with intelligence built in: every module, AI on every plan with nothing gated, BYO ownership of your AI and data, and self-serve setup with no consultant.',
    'Choose Revnator if you are a lean team that wants one unified, affordable platform for revenue with intelligence built in: every module on one record, Revenue Intelligence on the Pro plan, BYO ownership of your AI and data, and setup with no consultant.',
  ],
  ['Revnator has intelligence built in: AI is in all twelve modules and included on every plan, including the free one.', `Revnator has intelligence built in: it runs across all twelve modules, and ${PRO}.`],
  ['includes AI on every plan with nothing gated, supports BYOAI', 'includes Revenue Intelligence on the Pro plan, supports BYOAI'],
  [
    'Revnator believes a sales team should have one unified platform where AI runs every module out of the box, setup is self-serve, and you own your AI and data.',
    'Revnator believes a revenue team should have one unified platform where intelligence runs across every module, setup is quick, and you own your AI and data.',
  ],
  ['Revnator is self-serve and built to be operational in minutes:', 'Revnator is built to be operational quickly, and during the beta we set up the workspace with you:'],
  ['a revenue platform like Revnator is built for self-serve.', 'a revenue platform like Revnator is built to be set up quickly.'],
  ['Revnator gives you a sales-first, revenue platform that is unified, affordable, and yours to set up in an afternoon.', 'Revnator gives you a revenue operating system that is unified, affordable and quick to set up.'],
  [
    'You can test the fit with no risk: the free plan covers up to 100 contacts, AI is included, and setup takes minutes.',
    'You can test the fit with little risk: the Free plan covers up to 100 contacts, and during the beta we set up the workspace with you.',
  ],
  ['A ten-person team can build a working revenue platform in an afternoon with no consultant.', 'A ten-person team can have a working revenue platform without a consultant.'],
  [
    'One platform, every role, no handoff tax, and AI on every plan, so even a small specialized team',
    'One platform, every role and no handoff tax, so even a small specialized team',
  ],
  [
    'The platform absorbs the ops work that used to require a person, and AI is on every plan, with self-serve setup in minutes, so a small team',
    'The platform absorbs the ops work that used to require a person, so a small team',
  ],
  [
    'Critically, AI scoring is included on every plan, not gated behind an enterprise tier the way Einstein is a paid Salesforce add-on.',
    'Critically, Revenue Intelligence comes with the Pro plan rather than as a paid add-on, the way Einstein is for Salesforce.',
  ],
  ['directly into the pipeline, included on every plan, with self-serve setup and a free tier.', 'directly into the pipeline, and forecasting comes with the Growth plan.'],
  [
    'one platform, one data model, and AI included on the free plan.',
    'one platform, one data model, and intelligence built in rather than added later.',
  ],
  ['starting on a platform where AI is native and free from day one means', 'starting on a platform with intelligence built in from day one means'],
  ['Crucially, AI is included on the free plan: it is not gated behind an enterprise tier.', `${PRO} when you are ready for it: it is not gated behind an enterprise tier.`],
  [
    'Revnator is built for exactly this path: a revenue platform with a free plan for up to 100 contacts, AI on every tier, BYOAI so you control your AI costs, BYO enrichment with no markup, and self-serve setup that takes minutes instead of a quarter.',
    'Revnator is built for exactly this path: a revenue operating system with a Free plan for up to 100 contacts, Revenue Intelligence on the Pro plan, BYOAI so you control your AI costs, BYO enrichment with no markup, and setup we do with you during the beta instead of a quarter-long project.',
  ],
  ['Build lean, start free, scale when it is real', 'Build lean, start small, scale when it is real'],
  ['Build lean, start free.', 'Build lean, start small.'],
  [
    'Finally, a revenue platform wins on speed-to-value: with self-serve setup and AI on every plan, a growing team can be fully operational in a day instead of a quarter.',
    'Finally, a revenue platform wins on speed-to-value: with a short setup and intelligence built in, a growing team can be fully operational in days instead of a quarter.',
  ],
  [
    'If that sounds like your team, Revnator is a revenue platform you can try for free with up to 100 contacts: no implementation consultant, no sales call, AI included from day one.',
    'If that sounds like your team, sign up for the Revnator beta: the Free plan covers up to 100 contacts, there is no implementation consultant, and we set up the workspace with you.',
  ],
  ['In Revnator, Revenue Intelligence comes with the Pro plan, including the free one, and it runs', 'In Revnator, Revenue Intelligence comes with the Pro plan, and it runs'],
  [
    'A modern revenue platform is self-serve: Revnator setup takes minutes, with a 4-step CSV import wizard and de-duplication built in.',
    'A modern revenue platform is quick to set up: Revnator has a 4-step CSV import wizard and de-duplication built in, and during the beta we set up the workspace with you.',
  ],
  ['AI runs across all of it and is on every plan.', `Intelligence runs across all of it, and ${PRO}.`],
  [
    'Revnator is the unified revenue platform built for exactly this shift: twelve modules covering the full sales motion, AI woven through every one of them and included on every plan, BYO-everything so you own your keys and data, self-serve setup in minutes, and a free tier for up to 100 contacts.',
    'Revnator is the revenue operating system built for exactly this shift: twelve modules covering the whole revenue motion, intelligence woven through every one of them, BYO-everything so you own your keys and data, guided setup during the beta, and a Free plan for up to 100 contacts.',
  ],
  [
    'Twelve modules cover the full sales motion: Contact Intelligence, Account Intelligence, Sequences, Pipeline, Sales Operations, Calendar and Booking, Team Chat, Revenue Intelligence, Lead Capture Forms, Reports and Analytics, Integrations and API, and Social Media.',
    'Twelve modules cover the whole revenue motion, grouped by capability: contact intelligence, account intelligence and lead capture forms (Data); sequences, tasks and missions, calendar and booking, team chat and social publishing (Operations); pipeline and reports (Analytics); Revenue Intelligence (Intelligence); and integrations, API and MCP (Integration).',
  ],
  [
    'Setup is self-serve and takes minutes, the free plan lets you trial the platform with real data before committing,',
    'Setup is guided during the beta, the Free plan lets you test the platform with real data before committing,',
  ],
  ['One platform, one bill, AI included, no integration tax.', 'One platform, one bill, intelligence built in, no integration tax.'],
  [
    "Revnator has a genuinely free plan for up to 100 contacts and affordable paid plans with AI on every tier: a fraction of the fragmented stack's cost.",
    "Revnator has a Free plan for up to 100 contacts and affordable paid plans, with Revenue Intelligence on the Pro plan: a fraction of the fragmented stack's cost.",
  ],
  [
    'That is exactly what Revnator is built to be: a revenue platform that replaces the fragmented stack with twelve native modules, AI on every plan, BYOAI and self-hostable AI for full data ownership, and a free plan so you can start without a sales call.',
    'That is exactly what Revnator is built to be: a revenue operating system that replaces the fragmented stack with twelve native modules on one record, BYOAI and self-hostable AI for full data ownership, and a Free plan for up to 100 contacts.',
  ],
  [
    'Revnator setup takes minutes and there is a free plan for up to 100 contacts, which means',
    'During the beta we set up Revnator with you, and there is a Free plan for up to 100 contacts, which means',
  ],
  ['A revenue platform should be self-serve.', 'A revenue platform should be quick to set up.'],
  [
    'Revnator, for example, ships twelve modules in one platform: Contact Intelligence with AI lead scoring on every contact, Account Intelligence built for ABM, Sequences that personalize each email at send time, an Pipeline with win-probability scoring, Sales Operations for tasks and missions, Calendar and Booking with public booking pages, Team Chat, built-in Revenue Intelligence, Lead Capture Forms, Reports and Analytics, Integrations and a public API, and Social Media.',
    'Revnator, for example, ships twelve modules on one record, grouped by capability: contact intelligence with AI lead scoring, account intelligence built for ABM and lead capture forms (Data); sequences that personalize each email at send time, tasks and missions, calendar and booking with public booking pages, team chat and social publishing (Operations); a pipeline with win-probability scoring and reports (Analytics); Revenue Intelligence (Intelligence); and integrations, a public API and an MCP server (Integration).',
  ],
  [
    'It ships twelve native modules: Contact Intelligence with AI lead scoring on every contact, Account Intelligence for ABM with health scores, Sequences that personalize each email at send time, an Pipeline with win-probability scoring and automatic at-risk flagging, Sales Operations with tasks and missions, Calendar and Booking with public booking pages, Team Chat, built-in Revenue Intelligence, Lead Capture Forms, Reports and Analytics, Integrations and a public API, and Social Media.',
    'It ships twelve native modules on one record, grouped by capability: contact intelligence with AI lead scoring, account intelligence with health scores and lead capture forms (Data); sequences that personalize each email at send time, tasks and missions, calendar and booking, team chat and social publishing (Operations); a pipeline with win-probability scoring and at-risk alerts, and reports (Analytics); Revenue Intelligence (Intelligence); and integrations, a public API and an MCP server (Integration).',
  ],
  [
    'It replaces the CRM, the sequencer, the scheduler, the enrichment layer, the team chat, the AI tools, and the analytics with twelve integrated modules: Contact Intelligence, Account Intelligence, Sequences, Pipeline, Sales Operations, Calendar and Booking, Team Chat, Revenue Intelligence, Lead Capture Forms, Reports and Analytics, Integrations and API, and Social Media.',
    'It replaces the CRM, the sequencer, the scheduler, the enrichment layer, the team chat, the AI tools and the analytics with twelve integrated modules across the six capabilities: Data, Operations, Analytics, Intelligence, Integration and Whiteboard.',
  ],
  [
    'Revnator is in beta with a free plan that supports up to 100 contacts, Revenue Intelligence comes with the Pro plan, not an enterprise tier, and setup is self-serve in minutes rather than a project.',
    'Revnator is in beta with a Free plan that supports up to 100 contacts, Revenue Intelligence comes with the Pro plan rather than an enterprise tier, and setup is guided rather than a project.',
  ],
  [
    'Revnator brings the whole sales job, twelve modules, into one platform, with Revenue Intelligence on the Pro plan, a free tier for up to 100 contacts, and self-serve setup in minutes.',
    'Revnator brings the whole revenue job, twelve modules, into one platform, with Revenue Intelligence on the Pro plan, a Free plan for up to 100 contacts, and guided setup during the beta.',
  ],
  [
    'Revnator includes AI on every plan rather than as a premium add-on, supports BYO enrichment',
    'Revnator includes Revenue Intelligence on the Pro plan rather than as a separate add-on, supports BYO enrichment',
  ],
  ['and offers a genuinely free plan for up to 100 contacts.', 'and offers a Free plan for up to 100 contacts.'],
  [
    'Revnator is a revenue platform built exactly for this: twelve native modules, AI on every plan, BYOAI and BYO enrichment for full ownership, self-serve setup, and a free plan for up to 100 contacts so you can test the thesis with your own team.',
    'Revnator is a revenue operating system built exactly for this: twelve native modules on one record, BYOAI and BYO enrichment for full ownership, guided setup during the beta, and a Free plan for up to 100 contacts so you can test the thesis with your own team.',
  ],
  [
    'the bar Revnator sets: AI on every plan, a unified platform, self-serve setup in minutes, and a free tier for up to 100 contacts so a skeptical team',
    'the bar Revnator sets: one platform on one record, intelligence built into every module, guided setup during the beta, and a Free plan for up to 100 contacts so a skeptical team',
  ],
  [
    'And because Revenue Intelligence comes with the Pro plan, including the free tier of up to 100 contacts, you can evaluate this without a procurement cycle.',
    `${PRO}, and you can evaluate the platform on the Free plan without a procurement cycle.`,
  ],
  ['Revenue Intelligence comes with the Pro plan, the free tier covers up to 100 contacts, and setup takes minutes.', `${PRO}, and ${FREE}.`],
  ['The free plan covers up to 100 contacts, Revenue Intelligence comes with the Pro plan, and setup is self-serve in minutes.', `The Free plan covers up to 100 contacts, and ${PRO}.`],
  [
    'Revnator is self-serve with setup in minutes and a free plan for up to 100 contacts, so',
    'Revnator has a Free plan for up to 100 contacts, and during the beta we set up the workspace with you, so',
  ],
  [
    'Revnator leans into this directly: it is self-serve, setup takes minutes, and there is a free plan for up to 100 contacts, so a prospect can experience the product before they ever decide to talk to anyone.',
    'Revnator leans into this: there is a Free plan for up to 100 contacts, so a team can try the product on real data before committing.',
  ],
  [
    'and a self-serve free plan for up to 100 contacts that lets prospects evaluate before they ever talk to you.',
    'and a Free plan for up to 100 contacts that lets a team evaluate on real data.',
  ],
  [
    "instead of against it, Revnator's free plan supports up to 100 contacts and takes minutes to set up.",
    'instead of against it, sign up for the Revnator beta: the Free plan supports up to 100 contacts, and we set up the workspace with you.',
  ],
  ['and it is free for up to 100 contacts, with self-serve setup that takes minutes.', 'and the Free plan covers up to 100 contacts.'],
  ['The best modern CRMs include AI intelligence in every plan, including free.', 'The best modern CRMs build intelligence into the product instead of selling it as a separate add-on.'],
  ['They should work on every plan, including free.', 'They should be part of the product, not a separate add-on.'],
  ['and the self-serve setup means you are not waiting on a consultant', 'and a guided setup means you are not waiting on a consultant'],
  ['And setup is self-serve in minutes: no six-figure implementation', 'And setup is guided during the beta: no six-figure implementation'],
  [
    'Setup is self-serve and takes minutes, and the free plan lets you try the whole approach before committing.',
    'During the beta we set up the workspace with you, and the Free plan lets you try the whole approach before committing.',
  ],
  [
    'On complexity, setup is self-serve and takes minutes, with no implementation consultant.',
    'On complexity, there is no implementation consultant: during the beta we set up the workspace with you.',
  ],
  ['The architecture is designed for a team to onboard itself in an afternoon.', 'The architecture is designed so a team can be running within days, not a quarter.'],

  // Docs: the platform covers revenue, not only sales.
  [
    'Revnator brings every part of the sales motion into one app:',
    'Revnator brings the whole of revenue work into one platform:',
  ],
]

// ── Rules ───────────────────────────────────────────────────────────────

const TERMS: [RegExp, Replacer][] = [
  // The category.
  [/\b([Ss])ales operating system(s?)\b/g, (_m: string, s: string, pl: string) => `${s === 'S' ? 'R' : 'r'}evenue operating system${pl}`],
  [/\b([Ss])ales infrastructure\b/g, (_m: string, s: string) => `${s === 'S' ? 'R' : 'r'}evenue infrastructure`],
  [/\bthe (full|entire|whole) sales job\b/g, 'the $1 revenue job'],
  [/\boperates the sales motion\b/g, 'operates the revenue motion'],
  [/\breasons every B2B sales team needs one\b/g, 'reasons every B2B team needs one'],
  // The plan is called Free on the pricing page.
  [/\b(?:free plan|free tier)( for up to| that supports up to| that covers up to| covers up to| supports up to)( 100 contacts)/g, 'Free plan$1$2'],
  [/\bRevnator(['’]s) free plan\b/g, 'Revnator$1 Free plan'],
  [/\bstart on the free tier\b/g, 'start on the Free plan'],

  // Current module names (src/seed/v2 and the Modules collection).
  [/\bRevnator(['’]s) Sales Operations module\b/g, 'Revnator$1 Tasks, missions and workspace module'],
  [/\bthe Sales Operations module\b/g, 'the Tasks, missions and workspace module'],
  [/\b([Tt])he Sales Operations dashboard\b/g, '$1he workspace dashboard'],
  [/\bthe daily briefing in Sales Operations\b/g, 'the daily briefing in the workspace'],
  [/\bSales Operations (?:with|for) tasks and missions\b/g, 'tasks and missions'],
  [/\bReports and Analytics\b/g, 'Reports and dashboards'],
  [/\bReports and dashboards dashboards\b/g, 'Reports and dashboards'],
  [/\bContact Intelligence\b/g, 'Contact intelligence'],
  [/\bAccount Intelligence\b/g, 'Account intelligence'],
  [/\bLead Capture Forms\b/g, 'lead capture forms'],
  [/\bCalendar and Booking\b/g, 'Calendar and booking'],
  [/\bTeam Chat\b/g, 'team chat'],
  [/\bIntegrations and (?:a public )?API\b/g, 'Integrations, API and MCP'],
  [/\bthe Social Media module\b/g, 'the Social publishing module'],
  [/\band Social Media\.$/g, 'and Social publishing.'],

  // Repairs of the first pass.
  [/\b([a-z])([A-Z]+s)\b/g, (_m: string, a: string, b: string) => a.toUpperCase() + b], // sDRs → SDRs
  [/\ban (daily briefing|suggestions queue|revenue|platform)\b/g, 'a $1'],
  [/\ban Pipeline\b/g, 'a pipeline'],
  [/\bAn Pipeline\b/g, 'A pipeline'],
  [/\bWhat actually means\b/g, 'What built-in intelligence actually means'],
  [/\bwhat actually means\b/g, 'what built-in intelligence actually means'],
  [/\bThis is what means:/g, 'This is what built-in intelligence means:'],
  // Sentences the first pass left starting in lower case.
  [
    /(^|[.!?]\s+)(a revenue platform|a platform with|platforms with|revenue platform|a revenue operating system|revenue operating system)\b/g,
    (_m: string, pre: string, w: string) => pre + w.charAt(0).toUpperCase() + w.slice(1),
  ],
]

const apply = (s: string, rules: [RegExp, Replacer][]) => rules.reduce((acc, [re, to]) => acc.replace(re, to as string), s)

/** Exact keys that matched in this run, so the script can report the rest. */
export const matched = new Set<string>()

export function fixPositioning(s: string): string {
  let out = s
  for (const [from, to] of EXACT) {
    if (out.includes(from)) {
      out = out.split(from).join(to)
      matched.add(from)
    }
  }
  return apply(out, TERMS)
}
