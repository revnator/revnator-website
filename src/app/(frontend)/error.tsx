'use client'

import Link from 'next/link'
import { useEffect } from 'react'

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

  return (
    <div className="ws-section">
      <div className="ws-wrap">
        <div className="ws-head">
          <p className="ws-eyebrow">Error</p>
          <h1 className="ws-h1">Something went wrong</h1>
          <p className="ws-lead">
            The page hit an unexpected error. Try again, or email{' '}
            <a href="mailto:support@revnator.com">support@revnator.com</a> if it keeps happening.
          </p>
          <div className="ws-actions">
            <button type="button" onClick={reset} className="rv-btn rv-btn--l ws-cta ws-cta--primary">
              Try again
            </button>
            <Link href="/" className="rv-btn rv-btn--l ws-cta ws-cta--secondary">
              Go to the home page
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
