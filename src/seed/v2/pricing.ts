// Planned plans, from the legacy pricing page (December 2026). Revnator is in
// early access, so every plan button leads to the beta sign-up and the page
// labels these as planned prices.
// CONFIRM before general availability: names, prices and limits.
export type Plan = {
  name: string;
  monthly: number | null; // per user per month, USD; null = free
  blurb: string;
  users: string;
  features: string[];
  cta: { label: string; href: 'beta' | 'demo' };
  featured?: boolean;
};

export const annualDiscount = 0.2;

export const plans: Plan[] = [
  {
    name: 'Free',
    monthly: null,
    blurb: 'For one person running revenue on real data.',
    users: '1 user',
    features: ['Up to 100 contacts', 'Contact management', '1 email sequence, 50 emails a day', '1 pipeline', 'Community support'],
    cta: { label: 'Sign up for beta', href: 'beta' },
  },
  {
    name: 'Starter',
    monthly: 15,
    blurb: 'For small teams starting outreach.',
    users: 'Up to 5 users',
    features: ['Up to 2,500 contacts', 'Full CRM with custom fields', '5 sequences, 500 emails a day', 'Basic reports', 'Calendar and 1 booking page', 'Email support'],
    cta: { label: 'Sign up for beta', href: 'beta' },
  },
  {
    name: 'Growth',
    monthly: 31,
    blurb: 'The full platform for growing revenue teams.',
    users: 'Up to 15 users',
    features: ['Unlimited contacts', 'Accounts and account health', 'Unlimited sequences, 2,000 emails a day', 'Multiple pipelines and forecasting', 'Full reports and exports', 'Unlimited booking pages', 'Forms, team chat and integrations', 'Priority support'],
    cta: { label: 'Sign up for beta', href: 'beta' },
    featured: true,
  },
  {
    name: 'Pro',
    monthly: 55,
    blurb: 'For teams that want intelligence working across every stage.',
    users: 'Unlimited users',
    features: ['Everything in Growth', 'Revenue Intelligence and agent workflows', 'Advanced analytics', 'API access and webhooks', 'Custom roles and permissions', 'Dedicated onboarding', 'SLA'],
    cta: { label: 'Sign up for beta', href: 'beta' },
  },
];

export type Row = { name: string; values: (string | boolean)[] };
export const comparison: { group: string; rows: Row[] }[] = [
  {
    group: 'Data',
    rows: [
      { name: 'Contacts', values: ['100', '2,500', 'Unlimited', 'Unlimited'] },
      { name: 'Users', values: ['1', '5', '15', 'Unlimited'] },
      { name: 'Custom fields', values: [false, true, true, true] },
      { name: 'Account management', values: [false, false, true, true] },
      { name: 'Contact enrichment', values: [false, false, true, true] },
      { name: 'Lead capture forms', values: [false, false, true, true] },
    ],
  },
  {
    group: 'Operations and orchestration',
    rows: [
      { name: 'Email sequences', values: ['1', '5', 'Unlimited', 'Unlimited'] },
      { name: 'Emails per day', values: ['50', '500', '2,000', '5,000'] },
      { name: 'A/B testing and warm-up', values: [false, false, true, true] },
      { name: 'Tasks and missions', values: [true, true, true, true] },
      { name: 'Booking pages', values: [false, '1', 'Unlimited', 'Unlimited'] },
      { name: 'Team chat', values: [false, false, true, true] },
    ],
  },
  {
    group: 'Analytics',
    rows: [
      { name: 'Pipelines', values: ['1', '1', 'Multiple', 'Unlimited'] },
      { name: 'Forecasting', values: [false, false, true, true] },
      { name: 'Reports', values: [false, 'Basic', 'Full', 'Advanced'] },
    ],
  },
  {
    group: 'Intelligence and integration',
    rows: [
      { name: 'Revenue Intelligence agents', values: [false, false, false, true] },
      { name: 'Integrations', values: [false, false, true, true] },
      { name: 'API and webhooks', values: [false, false, false, true] },
      { name: 'Custom roles', values: [false, false, false, true] },
    ],
  },
];

export const pricingFaq = [
  { q: 'Can I buy Revnator today?', a: 'Not yet. Revnator is in early access. Sign up for the beta and we set up your workspace with you. The prices on this page are the plans we expect to offer at general availability.' },
  { q: 'What does the beta include?', a: 'The modules that are live, a call to map your revenue process, and help bringing your own data in. We tell you before anything you use changes.' },
  { q: 'Will there be a free plan?', a: 'Yes. The planned free plan covers one user, up to 100 contacts, one email sequence and a basic pipeline.' },
  { q: 'Can I switch plans at any time?', a: 'Yes. Once billing starts, you can upgrade, downgrade or cancel from your account settings. Changes take effect at the start of your next billing cycle.' },
  { q: 'How is the price counted?', a: 'Per user, per month. Annual billing takes 20% off, applied automatically.' },
  { q: 'Can I bring my own AI provider?', a: 'Yes. Pro supports your own model keys, or models running on your own hardware, so you control the cost and the data.' },
  { q: 'Can we move from another CRM?', a: 'Yes. The CSV import maps fields and removes duplicates, with guides for HubSpot, Salesforce and Pipedrive. Two-way sync keeps your old tools current while you move across.' },
  { q: 'Is my data secure?', a: 'Data is encrypted at rest and in transit, and each workspace is kept separate with row-level isolation. See the security page for details.' },
  { q: 'Do you have an enterprise plan?', a: 'For teams of 20 or more we offer custom limits, SSO, SCIM, a dedicated onboarding lead, an account manager and an SLA. Talk to us.' },
];
