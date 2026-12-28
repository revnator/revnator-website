// The fixed labels inside page sections (blocks): the pricing switch, the
// architecture diagram, the revenue equation, roadmap statuses, process-flow
// steps and the timeline's "Now" tag. Each block has an optional "Labels"
// group in the admin; an empty field uses the wording below.
//
// No Payload imports: the block config reads these as admin placeholders.

export const BLOCK_TEXT = {
  pricingPlans: {
    monthly: 'Monthly',
    annual: 'Annual',
    annualSaves: 'Annual saves {percent}%',
    currency: '$',
    perUser: 'per user a month',
    billedYearly: ', billed yearly',
    freePrice: '$0',
    freeNote: 'free, with no time limit',
  },
  architecture: {
    sources: 'Sources',
    platform: 'Revnator platform',
  },
  revenueEquation: {
    revenue: 'Revenue',
    volume: 'Sales volume',
    pricing: 'Pricing',
  },
  roadmap: {
    live: 'Live',
    beta: 'In beta',
    next: 'Next',
    planned: 'Planned',
  },
  flow: {
    step: 'Step {n}',
    buyer: 'Buyer',
    automatic: 'Automatic',
    team: 'Team',
  },
  timeline: {
    current: 'Now',
  },
} as const

type Widen<T> = { -readonly [K in keyof T]: string }

export type BlockText = { [K in keyof typeof BLOCK_TEXT]: Widen<(typeof BLOCK_TEXT)[K]> }
export type BlockTextKind = keyof BlockText

/** Admin labels for each field, in the same order as the defaults. */
export const BLOCK_TEXT_LABELS: { [K in BlockTextKind]: Record<keyof BlockText[K], string> } = {
  pricingPlans: {
    monthly: 'Monthly button',
    annual: 'Annual button',
    annualSaves: 'Saving tag ({percent} is the discount)',
    currency: 'Currency symbol',
    perUser: 'Price unit',
    billedYearly: 'Added to the unit when annual is chosen',
    freePrice: 'Price shown for free plans',
    freeNote: 'Text beside the free price',
  },
  architecture: {
    sources: 'Left column label',
    platform: 'Middle column label',
  },
  revenueEquation: {
    revenue: 'First word',
    volume: 'Second word',
    pricing: 'Third word',
  },
  roadmap: {
    live: '"Live" status',
    beta: '"In beta" status',
    next: '"Next" status',
    planned: '"Planned" status',
  },
  flow: {
    step: 'Step number ({n} is the number)',
    buyer: '"Buyer" tag',
    automatic: '"Automatic" tag',
    team: '"Team" tag',
  },
  timeline: {
    current: 'Tag on the highlighted card',
  },
}

/** The block's labels with every empty field filled from the defaults. */
export function blockText<K extends BlockTextKind>(kind: K, value: unknown): BlockText[K] {
  const fallback = BLOCK_TEXT[kind] as Record<string, string>
  const source = value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(fallback)) {
    const s = source[k]
    // Not trimmed: "Added to the unit" text starts with a comma or a space.
    out[k] = typeof s === 'string' && s.trim() ? s : v
  }
  return out as BlockText[K]
}
