'use client'

import Link from 'next/link'
import { useEffect } from 'react'

import { useErrorText } from '@/components/site/ErrorText'
import { splitAt } from '@/lib/v2/siteText'

// Text from Settings → Site settings → Error pages, passed down by the root
// layout. If the layout itself failed, the built-in wording shows.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}): React.ReactElement {
  useEffect(() => {
    console.error('Page error:', error)
  }, [error])
  const t = useErrorText()
  const lead = splitAt(t.lead, 'email')

  return (
    <div className="ws-section">
      <div className="ws-wrap">
        <div className="ws-head">
          <p className="ws-eyebrow">{t.eyebrow}</p>
          <h1 className="ws-h1">{t.title}</h1>
          <p className="ws-lead">
            {lead ? (
              <>
                {lead[0]}
                <a href={`mailto:${t.supportEmail}`}>{t.supportEmail}</a>
                {lead[1]}
              </>
            ) : (
              t.lead
            )}
          </p>
          <div className="ws-actions">
            <button type="button" onClick={reset} className="rv-btn rv-btn--l ws-cta ws-cta--primary">
              {t.retryLabel}
            </button>
            <Link href="/" className="rv-btn rv-btn--l ws-cta ws-cta--secondary">
              {t.homeLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
