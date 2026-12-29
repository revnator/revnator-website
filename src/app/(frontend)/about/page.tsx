import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'

// Content comes from the "about" page in Payload (Pages collection). Static +
// ISR: publishing the page clears its cache tag; the hourly window is a safety net.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('about')

export default function AboutPage() {
  return <BlockPage slug="about" />
}