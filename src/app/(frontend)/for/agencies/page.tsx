import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'

// Content comes from the "for-agencies" page in Payload (Pages collection). Static +
// ISR: publishing the page clears its cache tag; the hourly window is a safety net.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('for-agencies')

export default function ForAgenciesPage() {
  return <BlockPage slug="for-agencies" />
}