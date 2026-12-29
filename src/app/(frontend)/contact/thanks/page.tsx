import { BlockPage, blockPageMetadata } from '@/components/site/pages/BlockPage'
import { CONTACT_THANKS_PAGE } from '@/lib/v2/defaultPages'

// Where the contact form sends visitors. Content comes from the
// "contact-thanks" page in Payload (Pages collection), with the default
// message as a fallback so a sent form never lands on a 404. Static + ISR.
export const revalidate = 3600

export const generateMetadata = () => blockPageMetadata('contact-thanks', CONTACT_THANKS_PAGE)

export default function ContactThanksPage() {
  return <BlockPage slug="contact-thanks" fallback={CONTACT_THANKS_PAGE} />
}
