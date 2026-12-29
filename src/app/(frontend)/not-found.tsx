import type { Metadata } from 'next'
import Link from 'next/link'

import { Cta } from '@/components/site/Cta'
import { getSiteText } from '@/lib/v2/site'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

// Plain text on white: a missing page is a dead end, not a campaign, so it
// gets none of the dark hero treatment the marketing pages use. The text and
// the popular pages come from Settings → Site settings → Error pages.
export default async function NotFound() {
  const { notFound: t } = (await getSiteText()).errors
  return (
    <div className="ws-section">
      <div className="ws-wrap ws-notfound">
        <div className="ws-notfound__text">
          <p className="ws-notfound__code">{t.code}</p>
          <h1 className="ws-h1">{t.title}</h1>
          <p className="ws-lead">{t.lead}</p>
          <div className="ws-actions">
            <Cta href={t.buttonHref} kind="primary">
              {t.buttonLabel}
            </Cta>
          </div>
        </div>
        <nav aria-label="Popular pages">
          <ul className="ws-notfound__list">
            {t.links.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>
                  <span className="ws-notfound__label">{p.label}</span>
                  {p.text && <span className="ws-notfound__desc">{p.text}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
