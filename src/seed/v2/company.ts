// Company content from the master deck. Figures in the deck are marked as
// samples, so the site shows none of them. Add verified numbers here when
// they are approved, each with its source.
export const principles = [
  { n: '01', title: 'Everything serves a purpose', text: 'If something is on the screen, it has a job. We remove the rest.' },
  { n: '02', title: 'Accessible by default', text: 'Every screen meets WCAG 2.2 AA for contrast, keyboard and screen readers.' },
  { n: '03', title: 'Easy to understand', text: 'Plain words and clear visuals, so a new user can read a screen at a glance.' },
  { n: '04', title: 'Intelligence supports people', text: 'Agents suggest and act within limits. People make the decisions.' },
];

export const milestones = [
  { when: '2024', title: 'Revenue model', text: 'Sales volume × pricing as the core idea.' },
  { when: 'Q1 2025', title: 'Data', text: 'Contacts, accounts and form fills.' },
  { when: 'Q3 2025', title: 'Orchestration', text: 'Sequences, email and WhatsApp outreach.' },
  { when: 'Q1 2026', title: 'Analytics', text: 'Dashboards, forecasting and risk.' },
  { when: 'Q4 2026', title: 'Intelligence agents', text: 'Agent-driven insights and workflows.', current: true },
  { when: '2027', title: 'Autonomous revenue', text: 'The end goal, in planning.' },
];

export const roadmap = [
  { stage: 'Stage 1', status: 'Live', title: 'Agent-driven insights', text: 'Agents read the pipeline and flag deals that need attention.' },
  { stage: 'Stage 2', status: 'In beta', title: 'Agent-driven workflows', text: 'Agents draft follow-ups and update records for review.', current: true },
  { stage: 'Stage 3', status: 'Next', title: 'Agent-driven sales and support', text: 'Agents handle routine conversations and hand over to a person when needed.' },
  { stage: 'End goal', status: 'Planned', title: 'Autonomous revenue generation', text: 'The platform finds, works and closes revenue within the rules you set.' },
];

// The comparison slide: separate tools against one platform.
export const comparisonRows = [
  { area: 'Customer data', before: 'Copied between tools, often out of date', after: 'One record shared by every module' },
  { area: 'Follow-ups', before: 'Set up again in each tool', after: 'One sequence across email and WhatsApp' },
  { area: 'Pricing and proposals', before: 'Spreadsheets and documents', after: 'Priced and sent from the deal' },
  { area: 'Forecast', before: 'Exported and rebuilt each week', after: 'Live from pipeline data' },
  { area: 'Intelligence', before: 'An add-on per tool, each with partial data', after: 'One intelligence layer that reads all of it' },
];

// The solution-flow slide.
export const flow = [
  { n: 1, title: 'Form fill', text: 'A buyer fills in a form on your site or social page.', who: 'Buyer', icon: 'forms' },
  { n: 2, title: 'Record', text: 'Revnator creates or updates the contact and account.', who: 'Automatic', icon: 'contacts' },
  { n: 3, title: 'Follow-up', text: 'Email and WhatsApp messages go out in minutes.', who: 'Automatic', icon: 'sequences' },
  { n: 4, title: 'Scheduling', text: 'The buyer picks a time from the seller’s calendar.', who: 'Buyer', icon: 'calendar-check' },
  { n: 5, title: 'Pipeline', text: 'A deal opens at the right stage, with the history attached.', who: 'Automatic', icon: 'pipeline' },
] as const;

// The how-it-works slide.
export const howItWorks = [
  { n: '01', title: 'Connect', text: 'Bring in contacts, accounts and form fills, or your own data. Two-way sync keeps other tools current.', modules: ['data', 'integration'] },
  { n: '02', title: 'Orchestrate', text: 'Sequences, follow-ups, pricing and scheduling run from the same record, across email and WhatsApp.', modules: ['operations'] },
  { n: '03', title: 'Accelerate', text: 'Dashboards, forecasts and agents show where revenue is at risk and what to do next.', modules: ['analytics', 'intelligence'] },
];


// From the legacy about page.
export const story = [
  { when: '2024', title: 'The frustration', text: 'Working as a solo founder, Sabareesh was spending more time managing five sales tools than selling, and decided there had to be a better way.' },
  { when: 'March 2025', title: 'First lines of code', text: 'The first prototype combined contacts, email sequences and pipeline in one workspace, built on nights and weekends.' },
  { when: 'Q4 2025', title: 'First customers', text: 'The first beta users joined, and their feedback shaped what Revnator is today.' },
  { when: '2026', title: 'Early access', text: 'Revnator opened its beta: the modules on one platform, for lean teams who would rather run revenue than manage tools.' },
];

export const beliefs = [
  { title: 'Speed over scope', text: 'We would rather ship ten great features than a hundred average ones. Every feature has to earn its place.' },
  { title: 'Built for users, not buyers', text: 'Many CRMs are designed to win over procurement. We design for the person who opens the app every morning.' },
  { title: 'Honest about where we are', text: 'Revnator is in early access. We publish the prices we plan to charge, and we say what is live and what is not.' },
];

export const founder = {
  name: 'Sabareesh S R',
  role: 'Founder and CEO',
  initials: 'SR',
  bio: 'A former sales operator, Sabareesh built Revnator after years of working with CRMs that slowed his teams down. He believes the best revenue tools are the ones people want to use.',
};
