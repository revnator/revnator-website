import type { IconName } from '@/design-system/icons';

// The platform, as the master deck describes it: six modules on one data
// model. The feature lists come from the modules live on the legacy site,
// regrouped under the deck's module names.
export type Team = 'marketing' | 'sales' | 'operations' | 'leadership';

export type Feature = { name: string; text: string; icon: IconName; legacy?: string };

export type Module = {
  slug: string;
  name: string;
  short: string; // nav label
  icon: IconName;
  summary: string; // one line, for cards and menus
  lead: string; // page lead
  features: Feature[];
  outcomes: string[];
  teams: Team[];
  status?: 'live' | 'beta';
};

export const modules: Module[] = [
  {
    slug: 'data',
    name: 'Data',
    short: 'Data',
    icon: 'database',
    summary: 'One record for every contact, account, form fill and conversation.',
    lead: 'Contacts, accounts, form fills, quotes and every conversation sit on one timeline that every module reads. Nobody copies data between tools.',
    features: [
      { name: 'Contact intelligence', text: 'Lead scoring, enrichment and a suggested next action on every contact.', icon: 'contacts', legacy: 'contacts' },
      { name: 'Account intelligence', text: 'Health scores and risk signals for every company you sell to.', icon: 'accounts', legacy: 'accounts' },
      { name: 'Lead capture forms', text: 'Drag-and-drop forms that create the contact, score the lead and start the follow-up.', icon: 'forms', legacy: 'forms' },
      { name: 'Engagement history', text: 'Emails, WhatsApp messages, meetings and page visits on one timeline.', icon: 'messages' },
      { name: 'Quotes and proposals', text: 'Every quote sent and every proposal opened, stored on the deal and the account.', icon: 'price-quote' },
      { name: 'Import and de-duplication', text: 'A four-step CSV import that maps fields and merges duplicates.', icon: 'refresh' },
    ],
    outcomes: ['One source of truth for every team', 'No copying between spreadsheets and tools', 'Clean records that agents can act on'],
    teams: ['marketing', 'sales', 'operations', 'leadership'],
  },
  {
    slug: 'operations',
    name: 'Operations and orchestration',
    short: 'Operations',
    icon: 'workflow',
    summary: 'Sequences, follow-ups, pricing, proposals and scheduling from the same record.',
    lead: 'Follow-ups, multi-channel sequences, dynamic pricing, proposals and booking run on schedule from the record, and stop when a buyer replies.',
    features: [
      { name: 'Automated sequences', text: 'Email and WhatsApp steps that run on schedule, rotate inboxes and stop on reply.', icon: 'sequences', legacy: 'outreach' },
      { name: 'Tasks and missions', text: 'A daily workspace that ranks the tasks most likely to move revenue.', icon: 'tasks', legacy: 'sales-ops' },
      { name: 'Scheduling', text: 'Booking pages and meeting prep. The meeting lands on the deal.', icon: 'calendar-check', legacy: 'calendar' },
      { name: 'Dynamic pricing', text: 'Price rules by product, location and customer type, set once.', icon: 'price-quote' },
      { name: 'Proposals', text: 'Quote from the deal, send the proposal and see when the buyer opens it.', icon: 'file-text' },
      { name: 'Social publishing', text: 'Plan, write and publish to several social platforms, with results tracked.', icon: 'social', legacy: 'social-media' },
      { name: 'Team chat', text: 'Real-time chat inside the workspace, linked to deals and accounts.', icon: 'message', legacy: 'chat' },
      { name: 'Form automation', text: 'A form fill creates the record, assigns an owner and starts a sequence.', icon: 'automation' },
    ],
    outcomes: ['Follow-ups go out in minutes, not days', 'Quotes leave the deal without a spreadsheet', 'Sellers spend their time with buyers'],
    teams: ['marketing', 'sales', 'operations'],
  },
  {
    slug: 'analytics',
    name: 'Analytics',
    short: 'Analytics',
    icon: 'chart-columns',
    summary: 'Dashboards, forecasting and risk, live from pipeline data.',
    lead: 'Dashboards, forecasts and risk alerts are calculated from the same records your teams work in, so nobody exports and rebuilds a report each week.',
    features: [
      { name: 'Pipeline board', text: 'A visual deal board with win scores and alerts on deals at risk.', icon: 'pipeline', legacy: 'pipeline' },
      { name: 'Dashboards', text: 'Revenue, email, pipeline and task dashboards that update as work happens.', icon: 'kpi', legacy: 'reports' },
      { name: 'Forecasting', text: 'Weighted pipeline and forecast against target, by team and by month.', icon: 'forecast' },
      { name: 'Risk and mitigation', text: 'Deals and accounts at risk, with the reason and a suggested next step.', icon: 'warning' },
      { name: 'Custom reports', text: 'Build reports on any field, schedule them and export them.', icon: 'reports' },
    ],
    outcomes: ['A forecast leadership can trust', 'Risk spotted while there is time to act', 'One set of numbers for every meeting'],
    teams: ['sales', 'operations', 'leadership'],
  },
  {
    slug: 'intelligence',
    name: 'Intelligence',
    short: 'Intelligence',
    icon: 'ai',
    summary: 'Reads the whole platform, names the next step and runs approved actions within your rules.',
    lead: 'Intelligence reads across every module, names the next best action, says why and shows how sure it is. People decide; approved actions run on their own and are logged for review.',
    features: [
      { name: 'Agent-driven insights', text: 'Agents read the pipeline and flag the deals and accounts that need attention.', icon: 'ai-insight' },
      { name: 'Agent-driven workflows', text: 'Agents draft follow-ups and update records, then wait for review.', icon: 'agent' },
      { name: 'Revenue Intelligence', text: 'Scores, reasons and a next step on every contact, account and deal, plus an assistant on Ctrl+K.', icon: 'ai-insight', legacy: 'revenue-intelligence' },
      { name: 'Bring your own AI', text: 'Use your own model provider and keys, or run models on your own hardware.', icon: 'plug' },
      { name: 'Daily briefing', text: 'Each morning, the three numbers and the one action that matter today.', icon: 'workspace' },
    ],
    outcomes: ['People decide, intelligence does the routine work', 'Every suggestion shows its reasons', 'Your data stays under your control'],
    teams: ['marketing', 'sales', 'operations', 'leadership'],
    status: 'beta',
  },
  {
    slug: 'integration',
    name: 'Integration',
    short: 'Integration',
    icon: 'api',
    summary: 'Data in and out, two-way sync and your choice of models.',
    lead: 'Connect inboxes, calendars, data providers and models. Two-way sync keeps your other tools current, and a full API and webhooks cover the rest.',
    features: [
      { name: 'Inboxes and calendars', text: 'Gmail, Outlook, Google Calendar and Microsoft 365.', icon: 'mail', legacy: 'integrations' },
      { name: 'Two-way CRM sync', text: 'Keep Salesforce, HubSpot or Pipedrive in step while you move across.', icon: 'sync' },
      { name: 'API and webhooks', text: 'A documented REST API, webhooks and rate limits that suit real workloads.', icon: 'webhook' },
      { name: 'MCP server', text: 'Let assistants such as Claude Desktop read and act on Revnator data, within your permissions.', icon: 'agent' },
      { name: 'Enrichment providers', text: 'Bring your own enrichment keys and choose the provider per field.', icon: 'database' },
    ],
    outcomes: ['Keep the tools you must keep', 'No lock-in on data or models', 'Move across at your own pace'],
    teams: ['operations', 'leadership'],
  },
  {
    slug: 'whiteboard',
    name: 'Whiteboard',
    short: 'Whiteboard',
    icon: 'component',
    summary: 'Build, customise and extend the platform with standard building blocks.',
    lead: 'Shape Revnator around how you sell. Add fields, stages, views and automations from standard building blocks, without waiting on a developer.',
    features: [
      { name: 'Custom fields and objects', text: 'Track what your business needs, on any record.', icon: 'grid' },
      { name: 'Pipelines and stages', text: 'As many pipelines as you run, each with its own stages and rules.', icon: 'pipeline' },
      { name: 'Workflow builder', text: 'Triggers, conditions and actions, assembled from blocks.', icon: 'workflow' },
      { name: 'Roles and permissions', text: 'Decide who sees and changes what, down to the field.', icon: 'shield-check' },
    ],
    outcomes: ['The platform fits the process', 'Changes in hours, not projects', 'Guardrails that keep data clean'],
    teams: ['operations', 'leadership'],
    status: 'beta',
  },
];

export const moduleBySlug = (slug: string) => modules.find((m) => m.slug === slug);

// The four capabilities on the platform slide.
export const capabilities = [
  { name: 'Data', text: 'Contacts, accounts and activity live in one record that every module uses.', icon: 'database' as IconName },
  { name: 'Operations', text: 'Tasks, follow-ups, pricing and proposals run from the record.', icon: 'tasks' as IconName },
  { name: 'Orchestration', text: 'Sequences across email and WhatsApp, on schedule, stopped by a reply.', icon: 'workflow' as IconName },
  { name: 'Analytics', text: 'Dashboards, forecasts and risk, live from pipeline data.', icon: 'chart-columns' as IconName },
];
