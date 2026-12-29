import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'

// Content comes from the "news" page in Payload (Pages collection); its
// "Latest items" section lists published news articles. Static + ISR.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('news')

export default function NewsPage() {
  return <BlockPage slug="news" />
}
