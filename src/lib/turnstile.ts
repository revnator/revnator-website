// Server-side check of a Cloudflare Turnstile token, used by /api/submit-form.
// Server code only: it reads TURNSTILE_SECRET_KEY.
// https://developers.cloudflare.com/turnstile/get-started/server-side-validation/

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export type TurnstileResult =
  | { ok: true; skipped: boolean }
  | { ok: false; reason: 'missing' | 'rejected' | 'unavailable' }

type VerifyResponse = {
  success?: boolean
  action?: string
  hostname?: string
  'error-codes'?: string[]
}

let warnedMissingSecret = false

/**
 * Checks a token with Cloudflare. Tokens are single use and expire after five
 * minutes. `action` must match the one the widget was rendered with, so a token
 * from one form can't be replayed on another.
 *
 * With no TURNSTILE_SECRET_KEY the check is skipped (and logged once), so a
 * missing variable never stops leads arriving.
 */
export async function verifyTurnstile(
  token: unknown,
  action: string,
  ip: string | null,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    if (!warnedMissingSecret) {
      console.error('TURNSTILE_SECRET_KEY is not set: form submissions are not checked for spam.')
      warnedMissingSecret = true
    }
    return { ok: true, skipped: true }
  }

  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) {
    return { ok: false, reason: 'missing' }
  }

  const body = new URLSearchParams({ secret, response: token })
  if (ip) body.set('remoteip', ip)

  let json: VerifyResponse
  try {
    const res = await fetch(VERIFY_URL, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    })
    json = (await res.json()) as VerifyResponse
  } catch (error) {
    console.error('Turnstile verification request failed:', error)
    return { ok: false, reason: 'unavailable' }
  }

  if (!json.success) {
    console.warn('Turnstile rejected a submission:', json['error-codes'])
    return { ok: false, reason: 'rejected' }
  }
  // Cloudflare's test keys report the action "test"; real keys report ours.
  if (json.action && json.action !== action && json.action !== 'test') {
    console.warn(`Turnstile action mismatch: expected ${action}, got ${json.action}`)
    return { ok: false, reason: 'rejected' }
  }
  return { ok: true, skipped: false }
}
