import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'
import { GET_STARTED_PAGE } from '@/lib/v2/defaultPages'

// Content comes from the "get-started" page in Payload (Pages collection).
// Every main button leads here, so a missing page falls back to the default
// sign-up content instead of a 404. Static + ISR.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('get-started', GET_STARTED_PAGE)

export default function GetStartedPage() {
  return <BlockPage slug="get-started" fallback={GET_STARTED_PAGE} />
}
