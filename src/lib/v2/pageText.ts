// Headings and labels on the capability, module, solution and use case pages.
// Each collection has a "Headings" tab (group `pageText`). An empty field
// shows the wording below, so a blank field never leaves a gap on the page.
// Words in braces, such as {name}, are replaced with the page's values.

import { fill } from './siteText'

export type TextDef = {
  label: string
  /** The wording the page uses when the field is empty. Empty here means "use Site settings". */
  text: string
  note?: string
  long?: boolean
}

const NAME = '{name} becomes the name of this page.'
const TEAM = '{team} becomes the team name in lower case, such as "sales".'
const CAT = '{category} becomes the category name in lower case.'
const SITE_DEFAULT = 'Empty: the default closing text in Settings → Site settings → Closing.'

export const PAGE_TEXT = {
  capability: {
    moduleIndexOne: { label: 'Module list: label for one module', text: 'The module in {name}', note: NAME },
    moduleIndexMany: {
      label: 'Module list: label for several modules',
      text: '{count} modules in {name}',
      note: `{count} becomes the number of modules. ${NAME}`,
    },
    commonLabel: { label: 'Features shared by every module: label', text: 'Across every {name} module', note: NAME },
    exploreLabel: {
      label: 'Module link text',
      text: 'Explore {module}',
      note: '{module} becomes the module name.',
    },
    looseLabel: { label: 'Features without a module: heading', text: 'In {name}', note: NAME },
    outcomesTitle: { label: 'Outcomes heading', text: 'What your teams get' },
    othersLabel: { label: 'Other capabilities: label', text: 'The other capabilities, on the same records' },
    closingTitle: { label: 'Closing heading', text: 'Put {name} on one platform', note: NAME },
    closingLead: {
      label: 'Closing text',
      text: 'Sign up for the beta. We map your revenue process and set up your workspace with you.',
      long: true,
    },
  },
  module: {
    featuresTitle: { label: 'Sections heading', text: 'What {name} does', note: '{name} becomes the short name.' },
    compareTitle: { label: 'Comparison heading', text: 'How it compares' },
    compareLabel: {
      label: 'Comparison row label',
      text: 'Compared with {vs}',
      note: '{vs} becomes the "Compared with" value of each row.',
    },
    docsTitle: { label: 'Guides heading', text: 'Set it up' },
    docsLead: { label: 'Guides text', text: 'Step-by-step guides from the product documentation.', long: true },
    siblingsLabel: {
      label: 'Same capability: label',
      text: 'Also in {capability}',
      note: '{capability} becomes the capability name.',
    },
    othersLabel: { label: 'Other capabilities: label', text: 'Other capabilities' },
    flowTitle: { label: 'Revenue flow heading', text: 'Where {name} fits', note: '{name} becomes the short name.' },
    flowCaptionOne: {
      label: 'Revenue flow text, one highlighted step',
      text: 'The highlighted step runs in {name}. Every other step works on the same records.',
      note: 'Used when Explainer and screens → Caption is empty. {name} becomes the short name.',
      long: true,
    },
    flowCaptionMany: {
      label: 'Revenue flow text, several highlighted steps',
      text: 'The highlighted steps run in {name}. Every other step works on the same records.',
      note: 'Used when Explainer and screens → Caption is empty. {name} becomes the short name.',
      long: true,
    },
    closingTitle: { label: 'Closing heading', text: 'See {name} with your own records', note: '{name} becomes the short name.' },
    closingLead: {
      label: 'Closing text',
      text: 'Sign up and we set up your workspace with you, with your data already in it.',
      long: true,
    },
  },
  solution: {
    eyebrow: { label: 'Label above the title', text: 'For {team}', note: TEAM },
    bringsLabel: { label: 'Hero diagram: label', text: 'What {team} brings in', note: TEAM },
    recordLabel: { label: 'Hero diagram: record', text: 'One shared record' },
    seenBy: {
      label: 'Hero diagram: who sees it',
      text: 'Seen by {teams}',
      note: '{teams} becomes the other teams, such as "marketing, operations".',
    },
    seenByAll: { label: 'Hero diagram: who sees it, when there are no other teams', text: 'Seen by every team' },
    jobsTitle: { label: 'Jobs heading', text: 'How {team} works in Revnator', note: TEAM },
    runsOn: { label: 'Capability links: label', text: 'Runs on' },
    changesTitle: { label: 'Before and after heading', text: 'What changes for {team}', note: TEAM },
    beforeLabel: { label: 'Before column', text: 'Without Revnator' },
    afterLabel: { label: 'After column', text: 'With Revnator' },
    othersLabel: { label: 'Other teams: label', text: 'The teams you work with use it too' },
    closingTitle: { label: 'Closing heading', text: 'Put {team} on the same revenue platform', note: TEAM },
    closingLead: { label: 'Closing text', text: '', note: SITE_DEFAULT, long: true },
  },
  // The problems heading and closing heading of a use case are the existing
  // "Problems heading" and "Closing heading" fields on its Page tab.
  useCase: {
    heroLinkLabel: { label: 'Second hero button: label', text: 'See the platform' },
    heroLinkHref: { label: 'Second hero button: link', text: '/platform' },
    modulesTitle: { label: 'Modules heading', text: 'The modules behind it' },
    allLabel: { label: 'All use cases link', text: 'All use cases' },
    closingLead: { label: 'Closing text', text: '', note: SITE_DEFAULT, long: true },
  },
  // Blog → Blog page: the listing, category pages and post pages.
  blog: {
    eyebrow: { label: 'Listing: label above the title', text: 'Blog' },
    title: { label: 'Listing: title', text: 'Notes on growing revenue' },
    lead: {
      label: 'Listing: intro',
      text: 'Practical guides on sales, outreach, pipeline and AI, for lean teams.',
      long: true,
    },
    categoryLeadOne: {
      label: 'Category page: intro with one article',
      text: '{count} article on {category}.',
      note: `Used when the category has no description. ${CAT}`,
    },
    categoryLeadMany: {
      label: 'Category page: intro with several articles',
      text: '{count} articles on {category}.',
      note: `Used when the category has no description. {count} becomes the number of articles. ${CAT}`,
    },
    allLabel: { label: 'Category links: "all" link', text: 'All' },
    featuredLabel: {
      label: 'Featured post: label',
      text: 'Latest',
      note: 'Shown before the category name, as in "Latest · Sales".',
    },
    readLabel: { label: 'Featured post: link text', text: 'Read article' },
    emptyText: { label: 'Text when there are no articles', text: 'No articles yet.' },
    crumbLabel: { label: 'Post: breadcrumb label', text: 'Blog' },
    tocLabel: { label: 'Post: contents label', text: 'On this page' },
    boxTitle: { label: 'Post: box heading', text: 'Run this on one platform' },
    boxText: {
      label: 'Post: box text',
      text: 'Data, follow-ups, pipeline and forecasts on one record, for every revenue team.',
      long: true,
    },
    boxLinkLabel: {
      label: 'Post: box second button label',
      text: 'See the platform',
      note: 'The first button is the header button (Settings → Header → Buttons).',
    },
    boxLinkHref: { label: 'Post: box second button link', text: '/platform' },
    relatedTitle: { label: 'Post: related posts heading', text: 'Keep reading' },
    allArticlesLabel: { label: 'Post: link to the listing', text: 'All articles' },
  },
  blogSeo: {
    title: { label: 'Listing: page title', text: 'Blog' },
    description: {
      label: 'Listing: description',
      text: 'Practical guides on sales, outreach, pipeline and AI, for lean revenue teams.',
      long: true,
    },
    pageTitle: {
      label: 'Later listing pages: page title',
      text: 'Blog, page {n}',
      note: '{n} becomes the page number.',
    },
    categoryTitle: {
      label: 'Category page: page title',
      text: '{name} articles',
      note: '{name} becomes the category name. A category can set its own title on its SEO tab.',
    },
    categoryDescription: {
      label: 'Category page: description',
      text: 'Practical {category} articles from the Revnator blog, for lean teams that run their revenue in one system, from first touch to renewal.',
      note: `Used when the category has no SEO description or description of its own. ${CAT}`,
      long: true,
    },
  },
  // Documentation → Docs page: the docs home, guide pages and the sidebar.
  docs: {
    eyebrow: { label: 'Home: label above the title', text: 'Documentation' },
    title: { label: 'Home: title', text: 'Revnator documentation' },
    lead: {
      label: 'Home: intro',
      text: 'Everything you need to set up your workspace, manage contacts, send sequences and close deals.',
      long: true,
    },
    countText: {
      label: 'Home: guide count',
      text: '{guides} guides in {topics} topics.',
      note: 'Shown after the intro. {guides} and {topics} become the numbers.',
    },
    startTitle: { label: 'Home: "Start here" heading', text: 'Start here' },
    readLabel: { label: 'Home: "Start here" link text', text: 'Read' },
    topicsTitle: { label: 'Home: topics heading', text: 'Browse by topic' },
    homeHelp: {
      label: 'Home: help line',
      text: 'Can’t find what you need? Visit {support} or email {email}.',
      note: '{support} becomes a link to the support page. {email} becomes the support email, as a link.',
      long: true,
    },
    supportLabel: { label: 'Help line: support link text', text: 'support' },
    supportHref: { label: 'Help line: support link', text: '/support' },
    crumbLabel: { label: 'Guide: breadcrumb label', text: 'Docs' },
    updatedLabel: { label: 'Guide: date label', text: 'Updated' },
    prevLabel: { label: 'Guide: previous link', text: 'Previous' },
    nextLabel: { label: 'Guide: next link', text: 'Next' },
    pageHelp: {
      label: 'Guide: help line',
      text: 'Something unclear or out of date? Email {email}.',
      note: '{email} becomes the support email, as a link.',
      long: true,
    },
    tocLabel: { label: 'Guide: contents label', text: 'On this page' },
    navHome: { label: 'Sidebar: home link', text: 'Documentation home' },
    navFold: { label: 'Sidebar: button on small screens', text: 'Browse the documentation' },
  },
  // Resources → Resources page: the hub, the type pages and the item pages.
  // The type names themselves are on the Types tab.
  resources: {
    eyebrow: { label: 'Hub and type pages: label above the title', text: 'Resources' },
    allLabel: { label: 'Type tabs: "all" link', text: 'All' },
    blogLabel: { label: 'Type tabs: blog link', text: 'Blog' },
    featuredLabel: {
      label: 'Featured item: label',
      text: 'Featured',
      note: 'Shown before the type, as in "Featured · Ebook".',
    },
    emptyText: { label: 'Text when a list is empty', text: 'Nothing here yet. New material is on the way.' },
    latestTitle: { label: 'Hub: blog posts heading', text: 'Latest from the blog' },
    allArticlesLabel: { label: 'Hub: link to the blog', text: 'All articles' },
    crumbLabel: { label: 'Item: breadcrumb label', text: 'Resources' },
    bestForLabel: { label: 'Item: "Best for" label', text: 'Best for:' },
    findingsTitle: { label: 'Item: findings heading', text: 'Key findings' },
    insideTitle: { label: 'Item: contents heading', text: 'What’s inside' },
    learnTitle: { label: 'Webinar: contents heading', text: 'What you’ll learn' },
    coversTitle: { label: 'Report: chapters heading', text: 'What the report covers' },
    speakerOne: { label: 'Webinar: one speaker', text: 'Speaker' },
    speakerMany: { label: 'Webinar: several speakers', text: 'Speakers' },
    previewCaption: {
      label: 'Template: preview caption',
      text: 'Preview. The full template comes with the download.',
    },
    industryLabel: { label: 'Customer story: industry label', text: 'Industry' },
    sizeLabel: { label: 'Customer story: team size label', text: 'Team size' },
    storyClosingTitle: { label: 'Customer story: closing heading', text: 'Run your revenue process on one platform' },
    moreTitle: { label: 'Item: related heading', text: 'More resources' },
    allResourcesLabel: { label: 'Item: link to the hub', text: 'All resources' },
  },
  docsSeo: {
    title: { label: 'Home: page title', text: 'Documentation' },
    description: {
      label: 'Home: description',
      text: 'Set up your workspace, manage contacts, send sequences, close deals and build on the Revnator API.',
      long: true,
    },
  },
} satisfies Record<string, Record<string, TextDef>>

export type PageTextKind = keyof typeof PAGE_TEXT
export type PageText<K extends PageTextKind> = Record<keyof (typeof PAGE_TEXT)[K], string>

/**
 * The page's text: what the editor saved, or the default, with `values`
 * put in place. Braces with no value stay, so the caller can fill per-item
 * values such as {count} or {vs} afterwards with `fill`.
 */
export function pageText<K extends PageTextKind>(kind: K, saved: unknown, values: Record<string, string>): PageText<K> {
  const defs: Record<string, TextDef> = PAGE_TEXT[kind]
  const stored = saved && typeof saved === 'object' ? (saved as Record<string, unknown>) : {}
  const out: Record<string, string> = {}
  for (const [key, def] of Object.entries(defs)) {
    const value = stored[key]
    const text = typeof value === 'string' && value.trim() ? value.trim() : def.text
    out[key] = fill(text, values)
  }
  return out as PageText<K>
}

export { fill }
