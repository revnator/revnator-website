import type { Metadata } from 'next'
import Link from 'next/link'

import { Icon } from '@/components/site/Icon'

export const metadata: Metadata = { title: 'Message sent', robots: { index: false } }

// Where the contact form sends visitors after a successful submission.
export default function ContactThanksPage() {
  return (
    <main className="ws-section">
      <div className="ws-wrap">
        <div className="ws-sent" role="status">
          <span className="ws-sent__icon">
            <Icon name="check" size={24} />
          </span>
          <h1 className="ws-h2">Thanks. We have your message.</h1>
          <p className="ws-body">Someone from the team will reply within one working day.</p>
          <Link className="ws-more" href="/platform">
            While you wait, see the platform <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </main>
  )
}
