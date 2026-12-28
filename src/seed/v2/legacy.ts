import type { IconName } from '@/design-system/icons';

// Copied from the v2 prototype (src/content/legacy.ts): the agencies, why and
// support content. Seed input only; the site reads these from Payload.

// /for/agencies. The legacy page's figures ("200+ agencies", "3.2x") and its
// testimonial are unverified, so they are left out.
export const agencies = {
  title: 'Revnator for agencies',
  lead: 'Win new business, onboard clients and grow accounts on one revenue platform instead of five separate tools. Built for agencies that win by being responsive.',
  kinds: ['Marketing agencies', 'Creative studios', 'PR firms', 'Consultancies'],
  workflows: [
    { title: 'New business pitches', text: 'Track every prospect from first touch to signed contract, and see where each pitch stands at a glance.', tag: 'Pitch tracking', icon: 'pipeline' as IconName, points: ['A pipeline stage for each step of the pitch', 'Every email and meeting on the prospect record', 'Proposals priced and sent from the deal'] },
    { title: 'Client onboarding', text: 'Turn a signed contract into a mission with its own task list, so every client is welcomed the same way.', tag: 'Onboarding missions', icon: 'tasks' as IconName, points: ['Mission templates for each kind of engagement', 'Tasks assigned to the right person on day one', 'The client record carries over from the pitch'] },
    { title: 'Account growth', text: 'Watch client health, schedule regular check-ins and see which accounts are ready to buy more.', tag: 'Expansion', icon: 'trend-up' as IconName, points: ['Health signals on every account', 'Check-ins booked from the account', 'Accounts ready for more work, flagged with reasons'] },
  ],
  steps: [
    { title: 'Capture leads', text: 'Forms on your site create contacts.', feature: 'forms', icon: 'forms' as IconName, who: 'buyer' as const },
    { title: 'Follow up', text: 'Sequences make the first contact.', feature: 'outreach', icon: 'sequences' as IconName, who: 'automatic' as const },
    { title: 'Pitch and close', text: 'The pipeline tracks every pitch.', feature: 'pipeline', icon: 'pipeline' as IconName, who: 'team' as const },
    { title: 'Onboard', text: 'Mission templates standardise the hand-off.', feature: 'sales-ops', icon: 'tasks' as IconName, who: 'team' as const },
    { title: 'Grow and retain', text: 'Account health shows which clients need attention.', feature: 'accounts', icon: 'accounts' as IconName, who: 'automatic' as const },
  ],
  stack: ['pipeline', 'outreach', 'sales-ops', 'forms'],
};

// /why-revnator. Tool prices on the legacy page are left out: they go out of
// date and the legacy page's own plan price did not match the pricing page.
export const why = {
  problems: [
    { title: 'Too many tools', text: 'CRM in one tab, email in another, pipeline in a spreadsheet and the calendar somewhere else. Hours go on switching between them.' },
    { title: 'Data in silos', text: 'Contacts don’t sync with the email tool, the pipeline doesn’t show engagement, and every report starts with a CSV export.' },
    { title: 'Costs that add up', text: 'A seat in each tool, for each person, before anyone sends an email.' },
  ],
  replaces: [
    { tool: 'CRM', with: 'Contacts and accounts', feature: 'contacts' },
    { tool: 'Sequencing tool', with: 'Sequences', feature: 'outreach' },
    { tool: 'Scheduling tool', with: 'Calendar and booking', feature: 'calendar' },
    { tool: 'Team chat', with: 'Team chat', feature: 'chat' },
    { tool: 'Social scheduler', with: 'Social publishing', feature: 'social-media' },
    { tool: 'Report spreadsheets', with: 'Reports and dashboards', feature: 'reports' },
  ],
  reasons: [
    { title: 'Set up with you', text: 'No implementation project. In the beta we map your revenue process with you, bring your data in and start the first sequence together.', points: ['Connect Gmail or Outlook in one click', 'CSV import with column mapping', 'Sequence templates to start from'] },
    { title: 'Built for the people who make revenue', text: 'Most revenue tools need a dedicated admin. Revnator works the way lean teams do, so people open it and get on with the work.', points: ['A daily workspace with tasks, calls and follow-ups', 'Drag-and-drop pipeline updates', 'Useful before you configure anything'] },
    { title: 'Intelligence that works alongside your team', text: 'Revenue Intelligence handles routine work, such as account research, drafts and next steps, and shows its reasons. People handle the conversations and the decisions.', points: ['Drafts for review', 'Suggested next steps, with reasons', 'Account research'] },
  ],
  faq: [
    { q: 'How is Revnator different from HubSpot?', a: 'HubSpot grew from marketing software and adds tools around a CRM. Revnator is built as one revenue system for lean teams: data, outreach, scheduling, pipeline and reports on one record, with intelligence across all of it.' },
    { q: 'Can I move from my current CRM?', a: 'Yes. Import contacts from CSV with column mapping. There are guides for HubSpot, Salesforce and Pipedrive.' },
    { q: 'Is it right for my team size?', a: 'Revnator is built for lean teams, from a founder on their own to about 50 people, where the same few people run marketing, sales and customer success.' },
    { q: 'Do I need technical skills to set it up?', a: 'No. Connect your email and import your contacts. During the beta we help you set it up.' },
    { q: 'What does it integrate with?', a: 'Gmail, Outlook, Google Calendar, Salesforce, HubSpot, Pipedrive, Zapier, Slack, Stripe, SendGrid and more, plus a public API.' },
    { q: 'Can I use Revnator now?', a: 'Revnator is in early access. Sign up for the beta and we set up your workspace with you.' },
  ],
};

export const supportFaq = [
  { q: 'How do I get started?', a: 'Sign up for the beta. We email your login when your workspace is ready, then the quick start guide covers the first five minutes.' },
  { q: 'What if I get stuck during setup?', a: 'The documentation has step-by-step guides for each module. Or email support and we reply within one working day.' },
  { q: 'Can I move from another CRM?', a: 'Yes. The CSV import maps your columns. There are guides for HubSpot, Salesforce, Pipedrive and others.' },
  { q: 'How do I report a bug?', a: 'Use the feedback button in the app, or email bugs@revnator.com with a description and a screenshot. We reply to every report.' },
  { q: 'Where can I request a feature?', a: 'Email feedback@revnator.com. Popular requests move up the roadmap.' },
  { q: 'Do you offer priority support?', a: 'Pro and Enterprise plans include priority support with faster replies. Enterprise customers also get a dedicated account manager.' },
];
