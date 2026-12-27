import type { IconName } from '@/design-system/icons';
import type { Team } from './modules';

// The four teams the platform brings together. Order matters: it is the order
// they appear in the hero animation and the navigation.
export type TeamPage = {
  slug: Team;
  name: string;
  icon: IconName;
  role: string; // what this team contributes to revenue
  brings: string[]; // the data this team brings into Revnator (hero labels)
  gets: string; // one line: what they get back
  lead: string;
  problems: { before: string; after: string }[];
  jobs: { name: string; text: string; module: string }[];
};

export const teams: TeamPage[] = [
  {
    slug: 'marketing',
    name: 'Marketing',
    icon: 'megaphone',
    role: 'Creates demand',
    brings: ['Form fills', 'Social', 'Campaigns'],
    gets: 'See which campaigns turn into revenue, not just leads.',
    lead: 'Every form fill and social reply becomes a scored contact with a follow-up already running, and you can see which campaigns end up as won revenue.',
    problems: [
      { before: 'Leads exported to a spreadsheet and handed over by email', after: 'A form fill creates the record and starts the sequence in minutes' },
      { before: 'Lead quality argued about in every meeting', after: 'One score, built from behaviour, that sales and marketing both read' },
      { before: 'Attribution stops at the MQL', after: 'Campaigns traced through to closed revenue' },
    ],
    jobs: [
      { name: 'Capture', text: 'Forms on your site and social pages that create and score contacts.', module: 'data' },
      { name: 'Publish', text: 'Plan and publish social posts with AI drafts and analytics.', module: 'operations' },
      { name: 'Nurture', text: 'Multi-step email and WhatsApp sequences that stop on reply.', module: 'operations' },
      { name: 'Prove', text: 'Revenue by source and campaign, from the same records sales uses.', module: 'analytics' },
    ],
  },
  {
    slug: 'sales',
    name: 'Sales',
    icon: 'deal',
    role: 'Converts demand',
    brings: ['Deals', 'Meetings', 'Quotes'],
    gets: 'Spend the day with buyers. The follow-ups run themselves.',
    lead: 'Sellers start the day with a ranked list, send quotes from the deal and book meetings without the back-and-forth. Follow-ups run on their own.',
    problems: [
      { before: 'Five tabs open to work one deal', after: 'Contact, history, quote and next step on one screen' },
      { before: 'Follow-ups forgotten when the week gets busy', after: 'Sequences that run on schedule and stop when the buyer replies' },
      { before: 'Buyers wait days for a price', after: 'Quotes priced by rule and sent from the deal' },
    ],
    jobs: [
      { name: 'Prioritise', text: 'A daily workspace that ranks tasks and deals by what moves revenue.', module: 'operations' },
      { name: 'Engage', text: 'Email and WhatsApp from one sequence, with reply detection.', module: 'operations' },
      { name: 'Book', text: 'Booking pages that put the meeting on the deal.', module: 'operations' },
      { name: 'Close', text: 'A deal board with win scores and alerts on deals at risk.', module: 'analytics' },
    ],
  },
  {
    slug: 'operations',
    name: 'Operations',
    icon: 'workflow',
    role: 'Keeps revenue moving',
    brings: ['Pricing', 'Workflows', 'Delivery'],
    gets: 'Set the rules once. Revnator runs them on every deal.',
    lead: 'Revenue operations, delivery and customer success work from the same record. Price rules, approvals, hand-offs and renewals run as workflows instead of chasing.',
    problems: [
      { before: 'Price lists in spreadsheets that drift out of date', after: 'Price rules by product, location and customer, applied to every quote' },
      { before: 'Hand-offs between sales and delivery lost in email', after: 'Workflows that create the tasks and owners when a deal is won' },
      { before: 'Three to five tools to keep in sync', after: 'One platform, with two-way sync for the tools you keep' },
    ],
    jobs: [
      { name: 'Configure', text: 'Fields, pipelines, stages and permissions from building blocks.', module: 'whiteboard' },
      { name: 'Automate', text: 'Triggers, conditions and actions that run across every module.', module: 'operations' },
      { name: 'Connect', text: 'Inboxes, calendars, CRMs and data providers, plus an API.', module: 'integration' },
      { name: 'Retain', text: 'Account health and renewal risk, flagged early.', module: 'data' },
    ],
  },
  {
    slug: 'leadership',
    name: 'Leadership',
    icon: 'leaderboard',
    role: 'Sets direction',
    brings: ['Targets', 'Forecast', 'Plans'],
    gets: 'One live view of revenue, and what to do about it.',
    lead: 'Pipeline, win rate, forecast and risk come straight from the work your teams do, so the numbers in the board meeting match the numbers in the field.',
    problems: [
      { before: 'Forecast rebuilt from exports every week', after: 'A forecast that updates as deals move' },
      { before: 'Each team reports its own version of the truth', after: 'One set of numbers from one data model' },
      { before: 'Risk found at the end of the quarter', after: 'Deals at risk flagged with a reason and a next step' },
    ],
    jobs: [
      { name: 'See', text: 'Three numbers and one chart: pipeline, win rate, deals at risk, revenue by month.', module: 'analytics' },
      { name: 'Forecast', text: 'Weighted pipeline against target, by team and month.', module: 'analytics' },
      { name: 'Act', text: 'Agents name the action that matters most today, and why.', module: 'intelligence' },
      { name: 'Govern', text: 'Roles, permissions and audit across every team.', module: 'whiteboard' },
    ],
  },
];

export const teamBySlug = (slug: string) => teams.find((t) => t.slug === slug);
