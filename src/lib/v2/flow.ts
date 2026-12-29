import type { IconName } from '@/design-system/icons'

// The revenue flow from the founder's notebook (design system .shots/pdf/p09):
// social media and form fills, plus your own data, become contacts and
// accounts; email and WhatsApp outreach lead to scheduling and the pipeline;
// reports read all of it; intelligence reads across the platform and
// integration connects it to other systems. The result is revenue.
//
// One list, used by the module explainer (ModuleFlow) and the Modules >
// Explainer field options, so the names and order never drift apart.

export const FLOW_NODES = [
  { key: 'social', label: 'Social media', icon: 'social' },
  { key: 'forms', label: 'Form fills', icon: 'forms' },
  { key: 'own-data', label: 'Your own data', icon: 'database' },
  { key: 'contacts', label: 'Contacts', icon: 'contacts' },
  { key: 'accounts', label: 'Accounts', icon: 'accounts' },
  { key: 'email', label: 'Email', icon: 'mail' },
  { key: 'whatsapp', label: 'WhatsApp', icon: 'message' },
  { key: 'scheduling', label: 'Scheduling', icon: 'calendar' },
  { key: 'pipeline', label: 'Pipeline', icon: 'pipeline' },
  { key: 'reports', label: 'Reports', icon: 'reports' },
  { key: 'intelligence', label: 'Intelligence', icon: 'ai' },
  { key: 'integration', label: 'Integration', icon: 'plug' },
] as const satisfies readonly { key: string; label: string; icon: IconName }[]

export type FlowNodeKey = (typeof FLOW_NODES)[number]['key']

export const FLOW_NODE_KEYS = FLOW_NODES.map((n) => n.key) as FlowNodeKey[]

export const isFlowNode = (v: unknown): v is FlowNodeKey =>
  typeof v === 'string' && (FLOW_NODE_KEYS as string[]).includes(v)

export const flowNode = (key: FlowNodeKey) => FLOW_NODES.find((n) => n.key === key)!

/**
 * Where each module sits in the flow, used when its Explainer field is empty.
 * Keys are module slugs.
 */
export const MODULE_FLOW: Record<string, FlowNodeKey[]> = {
  contacts: ['contacts'],
  accounts: ['accounts'],
  forms: ['forms'],
  outreach: ['email', 'whatsapp'],
  'sales-ops': ['scheduling', 'pipeline'],
  calendar: ['scheduling'],
  chat: ['accounts', 'pipeline'],
  'social-media': ['social'],
  pipeline: ['pipeline'],
  reports: ['reports'],
  'revenue-intelligence': ['intelligence'],
  integrations: ['integration', 'own-data'],
}
