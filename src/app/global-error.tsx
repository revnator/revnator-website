'use client'

// Replaces the root layout when it fails, so no site CSS is loaded here. The
// colours are Accelerator values written out (Stone 900 text, Lagoon 700
// action), square corners, the system font.
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}): React.ReactElement {
  return (
    <html lang="en-GB">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', backgroundColor: '#FFFFFF', color: '#212927' }}>
        <main
          style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}
        >
          <div style={{ maxWidth: '28rem' }}>
            <h1 style={{ margin: 0, fontSize: '2rem', lineHeight: 1.25, fontWeight: 500 }}>Something went wrong</h1>
            <p style={{ marginTop: '16px', fontSize: '1rem', lineHeight: 1.5, color: '#505A57' }}>
              Try again. If it keeps happening, email{' '}
              <a href="mailto:support@revnator.com" style={{ color: '#02644F' }}>
                support@revnator.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={reset}
              style={{
                marginTop: '24px',
                minHeight: '44px',
                padding: '0 20px',
                backgroundColor: '#02644F',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 0,
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 500,
              }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  )
}
