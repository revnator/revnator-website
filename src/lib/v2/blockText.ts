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
  // The home cover animation (Hero block, home page cover). Sample names and
  // figures (Northwind, $1.42M, "Lead scored 82") stay in the component.
  story: {
    scene1Name: 'Revenue',
    scene1Caption: 'Every business runs on revenue.',
    scene2Name: 'Scattered',
    scene2Caption: 'Today it is scattered across four teams, each with its own tools and its own number.',
    scene3Name: 'One platform',
    scene3Caption: 'Revnator brings marketing, sales, operations and leadership into one platform, working from one record.',
    scene4Name: 'Capabilities',
    scene4Caption:
      'The platform is built from six capabilities, and the work flows through them: captured, scored, followed up, approved and forecast.',
    scene5Name: 'Amplified',
    scene5Caption: 'Intelligence reads every layer and acts within your rules, so revenue runs faster with less manual work.',
    doneCaption: 'One platform under every revenue team. Revenue that is autonomous, accelerated and amplified.',
    revenue: 'Revenue',
    revenueNote1: 'What every team works toward',
    revenueNote2: 'Four teams, four numbers',
    revenueNote3: 'One number:',
    outcome1Word: 'Autonomous',
    outcome1Text: 'Routine steps run by rule',
    outcome2Word: 'Accelerated',
    outcome2Text: 'Every team moves on one record',
    outcome3Word: 'Amplified',
    outcome3Text: 'Intelligence names the next step',
    onRevnator: 'On Revnator',
    platformName: 'Revnator platform',
    platformSub: 'Built from six capabilities',
    layerIntelligence: 'Intelligence',
    informs: 'Informs',
    acts: 'Acts',
    layerCapabilities: 'Capabilities',
    layerRecord: 'Shared record',
    layerIntegration: 'Integration',
    hubName: 'Revnator',
    hubText: 'Four teams, one platform, one record',
    play: 'Play',
    pause: 'Pause',
    replay: 'Replay',
  },
  // The two intelligences diagram (Statement block).
  twin: {
    subjective: 'Subjective',
    subjectiveText: 'Human. Instinct, experience, memory, emotion and context.',
    overlap: 'Revenue',
    objective: 'Objective',
    objectiveText: 'Synthetic. Data, patterns, speed and scale.',
  },
  // The drawings inside the animated How it works cards.
  howDiagram: {
    step: 'Step {n}',
    sourcesTitle: 'Sources',
    join: 'Matched, merged and scored',
    oneRecord: '1 record',
    leadScore: 'Lead score',
    workTitle: 'New enquiry follow-up',
    queued: 'Queued',
    stage1: 'Lead',
    stage2: 'Qualified',
    stage3: 'Proposal',
    stage4: 'Won',
    stageNote: 'Deal moved from Lead to Proposal',
    forecastTitle: 'Q3 forecast',
    nextAction: 'Next best action',
  },
  // The revenue flow diagram on every module page (Settings → Site settings →
  // Diagrams). The module names in the boxes come from the same list.
  revenueFlow: {
    platformName: 'Revnator platform',
    platformSub: 'One record from first touch to revenue',
    laneCapture: 'Capture',
    laneRecords: 'Records',
    laneOutreach: 'Outreach',
    laneClose: 'Close',
    social: 'Social media',
    forms: 'Form fills',
    ownData: 'Your own data',
    contacts: 'Contacts',
    accounts: 'Accounts',
    email: 'Email',
    whatsapp: 'WhatsApp',
    scheduling: 'Scheduling',
    pipeline: 'Pipeline',
    reports: 'Reports',
    reportsText: 'Read every step, live',
    integration: 'Integration and extensibility',
    integrationText: 'Your systems in, through the API and webhooks.',
    intelligence: 'Intelligence',
    intelligenceText: 'Reads the data, the work, the patterns and the context. Names the next step and acts within your rules.',
    result: 'Revenue',
    resultText: 'autonomous, accelerated, amplified',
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
  story: {
    scene1Name: 'Scene 1: tab name',
    scene1Caption: 'Scene 1: caption',
    scene2Name: 'Scene 2: tab name',
    scene2Caption: 'Scene 2: caption',
    scene3Name: 'Scene 3: tab name',
    scene3Caption: 'Scene 3: caption',
    scene4Name: 'Scene 4: tab name',
    scene4Caption: 'Scene 4: caption',
    scene5Name: 'Scene 5: tab name',
    scene5Caption: 'Scene 5: caption',
    doneCaption: 'Caption when the story has finished',
    revenue: 'Revenue box: name',
    revenueNote1: 'Revenue box: note in scene 1',
    revenueNote2: 'Revenue box: note in scene 2',
    revenueNote3: 'Revenue box: label before the figure in scenes 3 and 4',
    outcome1Word: 'Outcome 1: word',
    outcome1Text: 'Outcome 1: text',
    outcome2Word: 'Outcome 2: word',
    outcome2Text: 'Outcome 2: text',
    outcome3Word: 'Outcome 3: word',
    outcome3Text: 'Outcome 3: text',
    onRevnator: 'Team cards: tag after joining',
    platformName: 'Platform: name',
    platformSub: 'Platform: text under the name',
    layerIntelligence: 'Layer: intelligence',
    informs: 'Intelligence: first tag',
    acts: 'Intelligence: second tag',
    layerCapabilities: 'Layer: capabilities',
    layerRecord: 'Layer: shared record',
    layerIntegration: 'Layer: integration',
    hubName: 'Centre: name',
    hubText: 'Centre: text',
    play: 'Play button',
    pause: 'Pause button',
    replay: 'Replay button',
  },
  twin: {
    subjective: 'Left square: name',
    subjectiveText: 'Left square: text',
    overlap: 'Overlap word',
    objective: 'Right square: name',
    objectiveText: 'Right square: text',
  },
  howDiagram: {
    step: 'Step badge ({n} is the number)',
    sourcesTitle: 'Card 1: panel title',
    join: 'Card 1: line between sources and record',
    oneRecord: 'Card 1: record tag',
    leadScore: 'Card 1: score label',
    workTitle: 'Card 2: panel title',
    queued: 'Card 2: status before it runs',
    stage1: 'Card 2: pipeline stage 1',
    stage2: 'Card 2: pipeline stage 2',
    stage3: 'Card 2: pipeline stage 3',
    stage4: 'Card 2: pipeline stage 4',
    stageNote: 'Card 2: note under the stages',
    forecastTitle: 'Card 3: panel title',
    nextAction: 'Card 3: suggestion label',
  },
  revenueFlow: {
    platformName: 'Platform: name',
    platformSub: 'Platform: text under the name',
    laneCapture: 'Lane 1 label',
    laneRecords: 'Lane 2 label',
    laneOutreach: 'Lane 3 label',
    laneClose: 'Lane 4 label',
    social: 'Box: social media',
    forms: 'Box: form fills',
    ownData: 'Box: your own data',
    contacts: 'Box: contacts',
    accounts: 'Box: accounts',
    email: 'Box: email',
    whatsapp: 'Box: WhatsApp',
    scheduling: 'Box: scheduling',
    pipeline: 'Box: pipeline',
    reports: 'Reports: name',
    reportsText: 'Reports: text',
    integration: 'Integration: name',
    integrationText: 'Integration: text',
    intelligence: 'Intelligence: name',
    intelligenceText: 'Intelligence: text',
    result: 'Result: word',
    resultText: 'Result: text after the word',
  },
}

/** Fields shown as a two-line text box in the admin. */
export const BLOCK_TEXT_LONG: ReadonlySet<string> = new Set([
  'scene1Caption',
  'scene2Caption',
  'scene3Caption',
  'scene4Caption',
  'scene5Caption',
  'doneCaption',
  'subjectiveText',
  'objectiveText',
  'integrationText',
  'intelligenceText',
])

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
