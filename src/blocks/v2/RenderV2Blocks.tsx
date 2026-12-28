import { Fragment, type ReactNode } from 'react'

import type { Page } from '@/payload-types'

import {
  Architecture,
  Cards,
  Closing,
  ComparisonTable,
  Faq,
  Flow,
  HowItWorksSection,
  PageHero,
  PointRows,
  Roadmap,
  Statement,
} from './content'
import {
  CapabilityTilesSection,
  CollectionListSection,
  ConfirmationSection,
  ContactFormSection,
  ModuleCardsSection,
  PricingCompareSection,
  PricingPlansSection,
  SignupFormSection,
  TeamCardsSection,
} from './lists'
import type { BlockContext } from './shared'

type Block = Page['layout'][number]

/**
 * Renders a Pages layout built from v2 blocks. Each block is one full-width
 * section. v1 blocks (content, media, form, call to action, archive) are
 * skipped: no v2 page uses them, and their Tailwind styles are being removed.
 */
export function RenderV2Blocks({ blocks }: { blocks: Page['layout'] | null | undefined }) {
  if (!blocks?.length) return null
  const featuredPlan = blocks
    .flatMap((b) => (b.blockType === 'pricingPlans' ? (b.plans ?? []) : []))
    .find((p) => p.featured)?.name

  return (
    <>
      {blocks.map((block, i) => {
        const ctx: BlockContext = { id: `b${i}`, first: i === 0 }
        return <Fragment key={block.id ?? i}>{renderBlock(block, ctx, featuredPlan)}</Fragment>
      })}
    </>
  )
}

function renderBlock(block: Block, ctx: BlockContext, featuredPlan?: string): ReactNode {
  switch (block.blockType) {
    case 'pageHero':
      return <PageHero block={block} ctx={ctx} />
    case 'closing':
      return <Closing block={block} ctx={ctx} />
    case 'statement':
      return <Statement block={block} ctx={ctx} />
    case 'cards':
      return <Cards block={block} ctx={ctx} />
    case 'pointRows':
      return <PointRows block={block} ctx={ctx} />
    case 'faq':
      return <Faq block={block} ctx={ctx} />
    case 'comparisonTable':
      return <ComparisonTable block={block} ctx={ctx} />
    case 'roadmap':
      return <Roadmap block={block} ctx={ctx} />
    case 'flow':
      return <Flow block={block} ctx={ctx} />
    case 'howItWorks':
      return <HowItWorksSection block={block} ctx={ctx} />
    case 'architecture':
      return <Architecture block={block} ctx={ctx} />
    case 'capabilityTiles':
      return <CapabilityTilesSection block={block} ctx={ctx} />
    case 'moduleCards':
      return <ModuleCardsSection block={block} ctx={ctx} />
    case 'teamCards':
      return <TeamCardsSection block={block} ctx={ctx} />
    case 'collectionList':
      return <CollectionListSection block={block} ctx={ctx} />
    case 'pricingPlans':
      return <PricingPlansSection block={block} ctx={ctx} />
    case 'pricingCompare':
      return <PricingCompareSection block={block} ctx={ctx} featuredPlan={featuredPlan} />
    case 'contactForm':
      return <ContactFormSection block={block} ctx={ctx} />
    case 'signupForm':
      return <SignupFormSection block={block} ctx={ctx} />
    case 'confirmation':
      return <ConfirmationSection block={block} ctx={ctx} />
    default:
      return null
  }
}
