'use client'

import { type Ref, useEffect, useImperativeHandle, useRef } from 'react'

// Cloudflare Turnstile, the spam check on the contact, resource download and
// beta sign-up forms. The widget runs in "interaction-only" mode, so most
// visitors see nothing; a checkbox appears only when Cloudflare is unsure.
// The token it produces is checked by /api/submit-form before a lead is saved.
//
// With no NEXT_PUBLIC_TURNSTILE_SITE_KEY the widget renders nothing and the
// forms send no token. Locally, .env.example has Cloudflare's test keys.

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

/** Shown when a visitor submits before the check has finished. */
export const TURNSTILE_PENDING = 'Please wait a moment while we check your browser, then send the form again.'

export const turnstileEnabled = SITE_KEY !== ''

type RenderOptions = {
  sitekey: string
  action: string
  appearance: 'always' | 'execute' | 'interaction-only'
  size: 'normal' | 'flexible' | 'compact'
  theme: 'light' | 'dark' | 'auto'
  callback: (token: string) => void
  'expired-callback': () => void
  'error-callback': () => void
}

type TurnstileApi = {
  render: (el: HTMLElement, options: RenderOptions) => string
  reset: (id: string) => void
  remove: (id: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let scriptPromise: Promise<TurnstileApi> | null = null

/** Loads Cloudflare's script once per page, however many forms are on it. */
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile missing')))
    script.onerror = () => {
      scriptPromise = null
      reject(new Error('Turnstile failed to load'))
    }
    document.head.appendChild(script)
  })
  return scriptPromise
}

export type TurnstileHandle = {
  /** Tokens are single use. Call after every submission attempt. */
  reset: () => void
}

export function Turnstile({
  action,
  onToken,
  ref,
}: {
  /** Recorded by Cloudflare and checked by the server, e.g. "contact". */
  action: string
  onToken: (token: string | null) => void
  ref?: Ref<TurnstileHandle>
}) {
  const container = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  // Keep the latest callback without re-rendering the widget.
  const tokenCallback = useRef(onToken)
  tokenCallback.current = onToken

  useImperativeHandle(ref, () => ({
    reset: () => {
      tokenCallback.current(null)
      if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
    },
  }))

  useEffect(() => {
    if (!SITE_KEY || !container.current) return
    let cancelled = false
    loadTurnstile()
      .then((api) => {
        if (cancelled || !container.current) return
        widgetId.current = api.render(container.current, {
          sitekey: SITE_KEY,
          action,
          appearance: 'interaction-only',
          size: 'flexible',
          theme: 'light',
          callback: (token) => tokenCallback.current(token),
          'expired-callback': () => tokenCallback.current(null),
          'error-callback': () => tokenCallback.current(null),
        })
      })
      .catch(() => tokenCallback.current(null))
    return () => {
      cancelled = true
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current)
      widgetId.current = null
    }
  }, [action])

  if (!SITE_KEY) return null
  return <div ref={container} className="ws-turnstile" />
}
