import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'

// Content comes from the "legal" page in Payload (Pages collection); its
// "Latest items" section lists the published legal documents. Static + ISR.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('legal')

export default function LegalPage() {
  return <BlockPage slug="legal" />
}
