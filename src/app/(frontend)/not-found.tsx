import type { Metadata } from 'next'
import Link from 'next/link'

import { Cta } from '@/components/site/Cta'
import { Steps } from '@/components/site/Steps'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="ws-notfound ws-field ws-field--section">
      <div className="ws-wrap ws-notfound__inner">
        <p className="ws-eyebrow ws-eyebrow--on-dark">404</p>
        <h1 className="ws-h1">This page has moved or never existed</h1>
        <p className="ws-lead">The site was rebuilt in December 2026, so some old addresses have changed.</p>
        <div className="ws-actions">
          <Cta href="/" kind="light">
            Go to the home page
          </Cta>
          <Cta href="/blog" kind="outline-light">
            Browse the blog
          </Cta>
        </div>
        <p className="ws-body">
          Looking for a module? Start at <Link href="/platform">the platform overview</Link>.
        </p>
      </div>
      <div className="ws-pagehero__art">
        <Steps />
      </div>
    </div>
  )
}
