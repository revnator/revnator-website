import type { Block, Field } from 'payload'

import { designIcon } from '../../fields/designIcon'
import { actionsField, faqItems, plainLink, pointSections, textList } from '../../fields/v2'
import { SITE_TEXT } from '../../lib/v2/siteText'
import { BLOCK_TEXT, BLOCK_TEXT_LABELS, BLOCK_TEXT_LONG, type BlockTextKind } from '../../lib/v2/blockText'

/**
 * Page blocks for the v2 design. An editor builds a page by stacking these in
 * the Pages layout. The React components that render them live next to this
 * file (phase 3); this file only defines what editors can enter.
 */

// ── Shared ──────────────────────────────────────────────────────────────

/** The heading that opens most sections: eyebrow, title and lead. */
const head = (description?: string): Field => ({
  name: 'head',
  label: 'Section heading',
  type: 'group',
  admin: { hideGutter: true, description },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', type: 'text', admin: { width: '30%', description: 'Small label above the title.' } },
        { name: 'title', type: 'text', admin: { width: '70%' } },
      ],
    },
    { name: 'lead', type: 'textarea', admin: { rows: 2 } },
    {
      type: 'row',
      fields: [
        {
          name: 'layout',
          type: 'select',
          defaultValue: 'stacked',
          admin: { width: '50%', description: 'Split puts the lead beside the title on wide screens.' },
          options: [
            { label: 'Stacked', value: 'stacked' },
            { label: 'Split', value: 'split' },
          ],
        },
        { ...plainLink('link', 'Link under the heading'), admin: { width: '50%' } } as Field,
      ],
    },
  ],
})

/** Background and anchor, in the block's sidebar-like settings row. */
const settings: Field = {
  name: 'settings',
  type: 'group',
  admin: { hideGutter: true },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'background',
          type: 'select',
          defaultValue: 'default',
          admin: { width: '50%', description: 'Alternate backgrounds between sections.' },
          options: [
            { label: 'White', value: 'default' },
            { label: 'Grey', value: 'sunken' },
          ],
        },
        {
          name: 'anchor',
          type: 'text',
          admin: {
            width: '50%',
            description: 'Optional id for links such as /platform#flow. Lower case, no spaces.',
          },
          validate: (value: unknown) =>
            !value || /^[a-z0-9-]+$/.test(String(value)) || 'Use lower-case letters, numbers and hyphens only.',
        },
      ],
    },
  ],
}

const block = (b: Block): Block => ({ ...b, fields: [...b.fields, settings] })

/**
 * The optional "Labels" group: the fixed words a section shows, such as
 * "Monthly" on the pricing switch. Empty fields use the default, which the
 * admin shows in grey.
 */
const labels = (
  kind: BlockTextKind,
  description?: string,
  condition?: (data: unknown, siblingData: Record<string, unknown>) => boolean,
  opts: { name?: string; label?: string } = {},
): Field => ({
  name: opts.name ?? 'labels',
  label: opts.label ?? 'Labels',
  type: 'group',
  admin: {
    description: description ?? 'Optional. Empty fields use the wording shown in grey.',
    ...(condition ? { condition } : {}),
  },
  fields: blockTextFields(kind),
})

/** One optional field per default in BLOCK_TEXT[kind], with the default as placeholder. */
export const blockTextFields = (kind: BlockTextKind): Field[] => {
  const defaults = BLOCK_TEXT[kind] as Record<string, string>
  const names = BLOCK_TEXT_LABELS[kind] as Record<string, string>
  return Object.keys(defaults).map((k): Field =>
    BLOCK_TEXT_LONG.has(k)
      ? { name: k, label: names[k], type: 'textarea', admin: { placeholder: defaults[k], rows: 2 } }
      : { name: k, label: names[k], type: 'text', admin: { placeholder: defaults[k] } },
  )
}

// ── Heroes and closings ─────────────────────────────────────────────────

export const PageHeroBlock = block({
  slug: 'pageHero',
  interfaceName: 'PageHeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'section',
      options: [
        { label: 'Home page cover (large, with the platform animation)', value: 'cover' },
        { label: 'Inner page', value: 'section' },
      ],
    },
    { name: 'eyebrow', type: 'text' },
    { name: 'title', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
    actionsField(),
    { name: 'note', type: 'text', admin: { description: 'Small print under the buttons.' } },
    textList('highlights', {
      label: 'Highlights strip',
      description: 'Optional one-line checklist under an inner-page hero, such as "Built for".',
      maxRows: 6,
    }),
    {
      name: 'showArt',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Show the stepped-columns pattern on inner pages.' },
    },
    labels(
      'story',
      'Optional. The captions, tab names and labels in the platform animation. The sample account, names and figures stay as they are. Empty fields use the wording shown in grey.',
      (_, s) => s?.variant === 'cover',
      { name: 'storyText', label: 'Animation text' },
    ),
  ],
})

export const ClosingBlock = block({
  slug: 'closing',
  interfaceName: 'ClosingBlock',
  labels: { singular: 'Closing call to action', plural: 'Closing calls to action' },
  fields: [
    { name: 'eyebrow', type: 'text', defaultValue: 'Next step' },
    { name: 'title', type: 'text', required: true, defaultValue: 'See Revnator with your own data' },
    { name: 'lead', type: 'textarea', defaultValue: 'Three steps, at your pace. Nothing to install.' },
    actionsField(),
    textList('offer', { label: 'Numbered steps', description: 'Shown as a numbered list beside the buttons.', maxRows: 4 }),
  ],
})

// ── Content sections ────────────────────────────────────────────────────

export const StatementBlock = block({
  slug: 'statement',
  interfaceName: 'StatementBlock',
  labels: { singular: 'Statement', plural: 'Statements' },
  fields: [
    head(),
    { name: 'statement', type: 'text', required: true, admin: { description: 'The large sentence.' } },
    { name: 'text', type: 'textarea' },
    {
      name: 'art',
      type: 'select',
      defaultValue: 'twoIntelligences',
      options: [
        { label: 'Two intelligences diagram', value: 'twoIntelligences' },
        { label: 'Revenue = sales volume × pricing', value: 'revenueEquation' },
        { label: 'None', value: 'none' },
      ],
    },
    labels(
      'revenueEquation',
      'Optional. The three words of the revenue equation. Empty fields use the wording shown in grey.',
      (_, s) => s?.art === 'revenueEquation',
    ),
    labels(
      'twin',
      'Optional. The words in the two intelligences diagram. Empty fields use the wording shown in grey.',
      (_, s) => !s?.art || s.art === 'twoIntelligences',
      { name: 'twinText', label: 'Diagram text' },
    ),
  ],
})

export const CardsBlock = block({
  slug: 'cards',
  interfaceName: 'CardsBlock',
  labels: { singular: 'Cards', plural: 'Cards' },
  fields: [
    head(),
    {
      type: 'row',
      fields: [
        {
          name: 'style',
          type: 'select',
          defaultValue: 'icon',
          admin: { width: '50%' },
          options: [
            { label: 'With icons', value: 'icon' },
            { label: 'Numbered (01, 02…, or the label if set)', value: 'numbered' },
            { label: 'Timeline (rising bars, date above the title)', value: 'timeline' },
            { label: 'Plain', value: 'plain' },
            { label: 'List beside the heading', value: 'list' },
            { label: 'Person (initials, name, role and bio)', value: 'person' },
          ],
        },
        {
          name: 'columns',
          type: 'select',
          defaultValue: '3',
          admin: { width: '50%', description: 'Ignored by the timeline, list and person styles.' },
          options: ['2', '3', '4', '5'].map((n) => ({ label: `${n} columns`, value: n })),
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Card', plural: 'Cards' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            designIcon({ width: '50%' }),
            {
              name: 'kicker',
              type: 'text',
              admin: { width: '50%', description: 'Date or label above the title, such as "Q1 2025".' },
            },
          ],
        },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        textList('points', { label: 'Checklist points' }),
        { name: 'tag', type: 'text', admin: { description: 'Optional tag shown on the card.' } },
        plainLink('link', 'Link'),
        {
          name: 'current',
          type: 'checkbox',
          admin: { description: 'Highlight this card, such as the current milestone.' },
        },
      ],
    },
    labels(
      'timeline',
      'Optional. The tag on the highlighted card in the timeline style. Empty uses the wording shown in grey.',
      (_, s) => s?.style === 'timeline',
    ),
  ],
})

export const PointRowsBlock = block({
  slug: 'pointRows',
  interfaceName: 'PointRowsBlock',
  labels: { singular: 'Alternating rows', plural: 'Alternating rows' },
  fields: [head(), pointSections('rows')],
})

export const FaqBlock = block({
  slug: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: 'Questions', plural: 'Questions' },
  fields: [head(), faqItems('items')],
})

export const ComparisonTableBlock = block({
  slug: 'comparisonTable',
  interfaceName: 'ComparisonTableBlock',
  labels: { singular: 'Before and after table', plural: 'Before and after tables' },
  fields: [
    head(),
    {
      type: 'row',
      fields: [
        { name: 'beforeLabel', type: 'text', defaultValue: 'Separate tools', admin: { width: '50%' } },
        { name: 'afterLabel', type: 'text', defaultValue: 'Revnator', admin: { width: '50%' } },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      labels: { singular: 'Row', plural: 'Rows' },
      admin: { initCollapsed: true },
      fields: [
        { name: 'area', type: 'text', admin: { description: 'Optional row heading, such as "Forecast".' } },
        {
          type: 'row',
          fields: [
            { name: 'before', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'after', type: 'text', required: true, admin: { width: '50%' } },
          ],
        },
        {
          name: 'href',
          type: 'text',
          admin: { description: 'Optional. Links the Revnator side, such as /platform/contacts.' },
        },
      ],
    },
  ],
})

export const RoadmapBlock = block({
  slug: 'roadmap',
  interfaceName: 'RoadmapBlock',
  labels: { singular: 'Roadmap', plural: 'Roadmaps' },
  fields: [
    head(),
    {
      name: 'stages',
      type: 'array',
      labels: { singular: 'Stage', plural: 'Stages' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'stage', type: 'text', required: true, admin: { width: '50%', description: 'Such as "Stage 1".' } },
            {
              name: 'status',
              type: 'select',
              required: true,
              defaultValue: 'next',
              admin: { width: '50%' },
              options: [
                { label: 'Live', value: 'live' },
                { label: 'In beta', value: 'beta' },
                { label: 'Next', value: 'next' },
                { label: 'Planned', value: 'planned' },
              ],
            },
          ],
        },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        { name: 'current', type: 'checkbox', admin: { description: 'Where Revnator is today.' } },
      ],
    },
    labels('roadmap', 'Optional. The status tag wording. Empty fields use the wording shown in grey.'),
  ],
})

export const FlowBlock = block({
  slug: 'flow',
  interfaceName: 'FlowBlock',
  labels: { singular: 'Process flow', plural: 'Process flows' },
  fields: [
    head(),
    {
      name: 'steps',
      type: 'array',
      labels: { singular: 'Step', plural: 'Steps' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', required: true, admin: { width: '40%' } },
            designIcon({ width: '30%' }),
            {
              name: 'who',
              type: 'select',
              defaultValue: 'automatic',
              admin: { width: '30%' },
              options: [
                { label: 'Buyer', value: 'buyer' },
                { label: 'Automatic', value: 'automatic' },
                { label: 'Team', value: 'team' },
              ],
            },
          ],
        },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    labels('flow'),
  ],
})

export const HowItWorksBlock = block({
  slug: 'howItWorks',
  interfaceName: 'HowItWorksBlock',
  labels: { singular: 'How it works', plural: 'How it works' },
  fields: [
    head(),
    {
      name: 'display',
      type: 'select',
      defaultValue: 'animated',
      options: [
        { label: 'Animated scroll explainer', value: 'animated' },
        { label: 'Numbered columns', value: 'numbered' },
      ],
    },
    {
      name: 'steps',
      type: 'array',
      maxRows: 4,
      labels: { singular: 'Step', plural: 'Steps' },
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
        {
          name: 'capabilities',
          type: 'relationship',
          relationTo: 'capabilities',
          hasMany: true,
          admin: { description: 'Shown as tags linking to each capability.' },
        },
      ],
    },
    labels(
      'howDiagram',
      'Optional. The step badge and the words in the three drawings. The sample names and figures stay as they are. Empty fields use the wording shown in grey.',
      (_, s) => s?.display !== 'numbered',
      { name: 'diagramText', label: 'Drawing text' },
    ),
  ],
})

export const ArchitectureBlock = block({
  slug: 'architecture',
  interfaceName: 'ArchitectureBlock',
  labels: { singular: 'Architecture diagram', plural: 'Architecture diagrams' },
  fields: [
    head(),
    {
      name: 'sources',
      type: 'array',
      labels: { singular: 'Source', plural: 'Sources' },
      admin: { initCollapsed: true, description: 'Where data comes from (left column).' },
      fields: [
        {
          type: 'row',
          fields: [designIcon({ width: '40%' }), { name: 'label', type: 'text', required: true, admin: { width: '60%' } }],
        },
      ],
    },
    {
      name: 'layers',
      type: 'array',
      labels: { singular: 'Layer', plural: 'Layers' },
      admin: { initCollapsed: true, description: 'The parts of the platform (middle).' },
      fields: [
        { name: 'name', type: 'text', required: true },
        {
          name: 'items',
          type: 'array',
          fields: [
            {
              type: 'row',
              fields: [designIcon({ width: '40%' }), { name: 'label', type: 'text', required: true, admin: { width: '60%' } }],
            },
          ],
        },
      ],
    },
    {
      name: 'bands',
      type: 'array',
      labels: { singular: 'Band', plural: 'Bands' },
      admin: { initCollapsed: true, description: 'Full-width bands under the layers.' },
      fields: [
        {
          type: 'row',
          fields: [
            designIcon({ width: '30%' }),
            { name: 'text', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'ai', type: 'checkbox', label: 'AI colour', admin: { width: '20%', style: { alignSelf: 'flex-end' } } },
          ],
        },
      ],
    },
    { name: 'outcomeLabel', type: 'text', defaultValue: 'Outcome' },
    { name: 'outcome', type: 'text', admin: { description: 'The right-hand column.' } },
    labels('architecture', 'Optional. The column labels. Empty fields use the wording shown in grey.'),
  ],
})

// ── Lists that read other collections ───────────────────────────────────

export const CapabilityTilesBlock = block({
  slug: 'capabilityTiles',
  interfaceName: 'CapabilityTilesBlock',
  labels: { singular: 'Capability tiles', plural: 'Capability tiles' },
  fields: [
    head(),
    {
      name: 'capabilities',
      type: 'relationship',
      relationTo: 'capabilities',
      hasMany: true,
      admin: { description: 'Leave empty to show every published capability in order.' },
    },
  ],
})

export const ModuleCardsBlock = block({
  slug: 'moduleCards',
  interfaceName: 'ModuleCardsBlock',
  labels: { singular: 'Module cards', plural: 'Module cards' },
  fields: [
    head(),
    {
      name: 'modules',
      type: 'relationship',
      relationTo: 'modules',
      hasMany: true,
      admin: { description: 'Leave empty to show every published module.' },
    },
  ],
})

export const TeamCardsBlock = block({
  slug: 'teamCards',
  interfaceName: 'TeamCardsBlock',
  labels: { singular: 'Team cards', plural: 'Team cards' },
  fields: [
    head(),
    {
      name: 'solutions',
      type: 'relationship',
      relationTo: 'solutions',
      hasMany: true,
      admin: { description: 'Leave empty to show every published team.' },
    },
  ],
})

export const CollectionListBlock = block({
  slug: 'collectionList',
  interfaceName: 'CollectionListBlock',
  labels: { singular: 'Latest items', plural: 'Latest items' },
  fields: [
    head(),
    {
      type: 'row',
      fields: [
        {
          name: 'source',
          type: 'select',
          required: true,
          defaultValue: 'resources',
          admin: { width: '50%' },
          options: [
            { label: 'Resources', value: 'resources' },
            { label: 'Blog posts', value: 'blog' },
            { label: 'Documentation sections', value: 'docs' },
            { label: 'Use cases', value: 'useCases' },
            { label: 'News', value: 'news' },
            { label: 'Legal documents', value: 'legal' },
          ],
        },
        { name: 'limit', type: 'number', defaultValue: 3, min: 1, max: 24, admin: { width: '50%' } },
      ],
    },
    {
      name: 'emptyText',
      label: 'Text when the list is empty',
      type: 'textarea',
      admin: {
        rows: 2,
        description: 'Shown under the heading when there is nothing to list. Leave blank to hide the whole section.',
      },
    },
    {
      name: 'extraCards',
      label: 'Extra cards',
      type: 'array',
      maxRows: 3,
      labels: { singular: 'Extra card', plural: 'Extra cards' },
      admin: {
        initCollapsed: true,
        description:
          'Hand-made cards added after the list, such as a link to the agencies page. Not used for documentation sections.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            designIcon({ width: '50%' }),
            { name: 'label', type: 'text', admin: { width: '50%', description: 'Small label, such as "By business".' } },
          ],
        },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', admin: { rows: 2 } },
        {
          type: 'row',
          fields: [
            { name: 'href', type: 'text', required: true, admin: { width: '50%', description: 'Such as /for/agencies.' } },
            { name: 'linkLabel', type: 'text', defaultValue: 'Read more', admin: { width: '50%' } },
          ],
        },
      ],
    },
  ],
})

// ── Pricing and contact ─────────────────────────────────────────────────

export const PricingPlansBlock = block({
  slug: 'pricingPlans',
  interfaceName: 'PricingPlansBlock',
  labels: { singular: 'Pricing plans', plural: 'Pricing plans' },
  fields: [
    head(),
    {
      name: 'annualDiscount',
      type: 'number',
      defaultValue: 20,
      min: 0,
      max: 90,
      admin: { description: 'Per cent off for annual billing. 0 hides the monthly/annual switch.' },
    },
    {
      name: 'plans',
      type: 'array',
      labels: { singular: 'Plan', plural: 'Plans' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
            {
              name: 'monthlyPrice',
              type: 'number',
              min: 0,
              admin: { width: '30%', description: 'USD per user per month. Empty means free.' },
            },
            {
              name: 'featured',
              type: 'checkbox',
              label: 'Most popular',
              admin: { width: '30%', style: { alignSelf: 'flex-end' } },
            },
          ],
        },
        { name: 'blurb', type: 'text' },
        { name: 'users', type: 'text', admin: { description: 'Such as "Up to 5 users".' } },
        textList('features', { label: 'Included' }),
        plainLink('cta', 'Button', true),
      ],
    },
    { name: 'note', type: 'text', admin: { description: 'Small print under the plans.' } },
    labels('pricingPlans', 'Optional. The billing switch and price wording. Empty fields use the wording shown in grey.'),
  ],
})

export const PricingCompareBlock = block({
  slug: 'pricingCompare',
  interfaceName: 'PricingCompareBlock',
  labels: { singular: 'Plan comparison table', plural: 'Plan comparison tables' },
  fields: [
    head(),
    textList('planNames', { label: 'Column headings', description: 'Plan names, in the same order as the values below.' }),
    {
      name: 'groups',
      type: 'array',
      labels: { singular: 'Group', plural: 'Groups' },
      admin: { initCollapsed: true },
      fields: [
        { name: 'group', type: 'text', required: true },
        {
          name: 'rows',
          type: 'array',
          admin: { initCollapsed: true },
          fields: [
            { name: 'name', type: 'text', required: true },
            {
              name: 'values',
              type: 'array',
              admin: { description: 'One per plan. Type "yes" or "no" for a tick or a dash.' },
              fields: [{ name: 'value', type: 'text' }],
            },
          ],
        },
      ],
    },
  ],
})

export const ContactFormBlock = block({
  slug: 'contactForm',
  interfaceName: 'ContactFormBlock',
  labels: { singular: 'Contact form', plural: 'Contact forms' },
  fields: [
    head(),
    textList('steps', { label: 'Numbered steps', description: 'What happens after they get in touch.', maxRows: 4 }),
    {
      name: 'channels',
      type: 'array',
      labels: { singular: 'Contact option', plural: 'Contact options' },
      admin: { initCollapsed: true, description: 'Shown beside the form, such as "Sales: sales@revnator.com".' },
      fields: [
        {
          type: 'row',
          fields: [
            designIcon({ width: '30%' }),
            { name: 'label', type: 'text', required: true, admin: { width: '30%' } },
            { name: 'value', type: 'text', required: true, admin: { width: '40%' } },
          ],
        },
        { name: 'href', type: 'text', admin: { description: 'Such as mailto:sales@revnator.com.' } },
      ],
    },
    {
      name: 'successPath',
      type: 'text',
      defaultValue: '/contact/thanks',
      admin: {
        description: 'Where visitors go after sending the form. Leave empty to show the success text in place of the form.',
      },
    },
    {
      name: 'form',
      label: 'Form text',
      type: 'group',
      admin: {
        description:
          'Optional. Empty fields use Settings → Site settings → Forms → Contact form. Field labels and error messages are shared by all forms and stay there.',
      },
      fields: [
        { name: 'intentLegend', label: 'Choice question', type: 'text', admin: { placeholder: SITE_TEXT.forms.contact.intentLegend } },
        {
          type: 'row',
          fields: [
            { name: 'intentDemo', label: 'First choice', type: 'text', admin: { width: '50%', placeholder: SITE_TEXT.forms.contact.intentDemo } },
            { name: 'intentQuestion', label: 'Second choice', type: 'text', admin: { width: '50%', placeholder: SITE_TEXT.forms.contact.intentQuestion } },
          ],
        },
        { name: 'messageLabel', label: 'Message label', type: 'text', admin: { placeholder: SITE_TEXT.forms.contact.messageLabel } },
        textList('teams', { label: 'Team options', description: `Empty uses: ${SITE_TEXT.forms.contact.teams.join(', ')}.` }),
        { name: 'submit', label: 'Button', type: 'text', admin: { placeholder: SITE_TEXT.forms.contact.submit } },
        { name: 'successTitle', label: 'Success heading', type: 'text', admin: { placeholder: SITE_TEXT.forms.contact.successTitle } },
        { name: 'successText', label: 'Success text', type: 'textarea', admin: { rows: 2, placeholder: SITE_TEXT.forms.contact.successText } },
      ],
    },
  ],
})

export const SignupFormBlock = block({
  slug: 'signupForm',
  interfaceName: 'SignupFormBlock',
  labels: { singular: 'Sign-up form', plural: 'Sign-up forms' },
  fields: [
    head(),
    textList('steps', { label: 'Numbered steps', description: 'What happens after they sign up.', maxRows: 4 }),
    {
      name: 'form',
      label: 'Form text',
      type: 'group',
      admin: {
        description:
          'Optional. Empty fields use Settings → Site settings → Forms → Beta sign-up form. In the success text, {email} becomes the address the visitor entered.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'heading', label: 'Form heading', type: 'text', admin: { width: '50%', placeholder: SITE_TEXT.forms.signup.heading } },
            { name: 'submit', label: 'Button', type: 'text', admin: { width: '50%', placeholder: SITE_TEXT.forms.signup.submit } },
          ],
        },
        { name: 'successTitle', label: 'Success heading', type: 'text', admin: { placeholder: SITE_TEXT.forms.signup.successTitle } },
        { name: 'successText', label: 'Success text', type: 'textarea', admin: { rows: 2, placeholder: SITE_TEXT.forms.signup.successText } },
        {
          type: 'row',
          fields: [
            { name: 'nextLabel', label: 'Link after sign-up', type: 'text', admin: { width: '50%', placeholder: SITE_TEXT.forms.signup.nextLabel } },
            { name: 'nextHref', label: 'Link address', type: 'text', admin: { width: '50%', placeholder: SITE_TEXT.forms.signup.nextHref } },
          ],
        },
      ],
    },
  ],
})

export const ConfirmationBlock = block({
  slug: 'confirmation',
  interfaceName: 'ConfirmationBlock',
  labels: { singular: 'Confirmation message', plural: 'Confirmation messages' },
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'Such as "Thanks. We have your message."' } },
    { name: 'text', type: 'textarea', admin: { rows: 2 } },
    plainLink('link', 'Link under the text'),
  ],
})

/** Every v2 block, in the order editors see them in the "Add block" menu. */
export const v2Blocks: Block[] = [
  PageHeroBlock,
  StatementBlock,
  CardsBlock,
  PointRowsBlock,
  HowItWorksBlock,
  FlowBlock,
  ArchitectureBlock,
  CapabilityTilesBlock,
  ModuleCardsBlock,
  TeamCardsBlock,
  ComparisonTableBlock,
  RoadmapBlock,
  PricingPlansBlock,
  PricingCompareBlock,
  ContactFormBlock,
  SignupFormBlock,
  ConfirmationBlock,
  CollectionListBlock,
  FaqBlock,
  ClosingBlock,
]
