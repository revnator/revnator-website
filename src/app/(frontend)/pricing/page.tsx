import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'

// Content comes from the "pricing" page in Payload (Pages collection). Static +
// ISR: publishing the page clears its cache tag; the hourly window is a safety net.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('pricing')

export default function PricingPage() {
  return <BlockPage slug="pricing" />
}