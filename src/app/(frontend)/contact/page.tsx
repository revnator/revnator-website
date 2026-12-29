import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'

// Content comes from the "contact" page in Payload (Pages collection). Static +
// ISR: publishing the page clears its cache tag; the hourly window is a safety net.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('contact')

export default function ContactPage() {
  return <BlockPage slug="contact" />
}