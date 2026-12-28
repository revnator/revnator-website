import type { Metadata } from 'next'
import Link from 'next/link'

import { Cta } from '@/components/site/Cta'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

// Plain text on white: a missing page is a dead end, not a campaign, so it
// gets none of the dark hero treatment the marketing pages use.
const PLACES = [
  { href: '/platform', label: 'Platform', text: 'The six capabilities and twelve modules.' },
  { href: '/pricing', label: 'Pricing', text: 'Plans, per user, per month.' },
  { href: '/docs', label: 'Documentation', text: 'Set-up guides and the API reference.' },
  { href: '/blog', label: 'Blog', text: 'Notes on running revenue with a lean team.' },
]

export default function NotFound() {
  return (
    <div className="ws-section">
      <div className="ws-wrap ws-notfound">
        <div className="ws-notfound__text">
          <p className="ws-notfound__code">Error 404</p>
          <h1 className="ws-h1">This page has moved or never existed</h1>
          <p className="ws-lead">The site was rebuilt in December 2026, so some old addresses have changed.</p>
          <div className="ws-actions">
            <Cta href="/" kind="primary">
              Go to the home page
            </Cta>
          </div>
        </div>
        <nav aria-label="Popular pages">
          <ul className="ws-notfound__list">
            {PLACES.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>
                  <span className="ws-notfound__label">{p.label}</span>
                  <span className="ws-notfound__desc">{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
