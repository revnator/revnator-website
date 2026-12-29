import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

import { verifyTurnstile } from '@/lib/turnstile'

const VALID_FORM_TYPES = ['contact', 'ebook', 'whitepaper', 'template', 'webinar', 'beta-signup'] as const
type FormType = (typeof VALID_FORM_TYPES)[number]

// The team sizes offered by ResourceForm. Anything else is dropped.
const TEAM_SIZES = ['1–5', '6–20', '21–50', '51–200', '200+']

// Sources the site's own forms send: "contact-page", "get-started-page" and
// "resource:<type>/<slug>".
const SOURCE = /^(contact-page|get-started-page|resource:[a-z0-9-]{1,80}\/[a-z0-9-]{1,120})$/

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Field length caps. The forms never send more; the caps stop junk being stored.
const MAX = { name: 100, email: 254, company: 200, subject: 200, message: 5000 } as const
const MAX_BODY_BYTES = 16 * 1024

// In-memory rate limiting (sufficient for launch, upgrade to Redis if needed)
const rateLimitMap = new Map<string, { count: number; firstRequest: number }>()
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute
const RATE_LIMIT_MAX = 5 // max 5 submissions per minute per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now()

  // Lazy cleanup: purge expired entries when map grows beyond 100
  if (rateLimitMap.size > 100) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (now - value.firstRequest > RATE_LIMIT_WINDOW) {
        rateLimitMap.delete(key)
      }
    }
  }

  const entry = rateLimitMap.get(ip)

  if (!entry || now - entry.firstRequest > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, firstRequest: now })
    return false
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true
  }

  entry.count++
  return false
}

/**
 * The client IP for rate limiting. Netlify sets x-nf-client-connection-ip at its
 * edge and overwrites any value the client sends, so it cannot be spoofed the way
 * x-forwarded-for can. Locally the header is absent and everyone shares one bucket.
 */
function clientIp(req: NextRequest): string {
  return req.headers.get('x-nf-client-connection-ip')?.trim() || 'local'
}

const bad = (error: string, status = 400): NextResponse => NextResponse.json({ error }, { status })

/** A trimmed string no longer than `max`, '' for a missing field, or null for the wrong type or length. */
function text(value: unknown, max: number): string | null {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') return null
  const v = value.trim()
  return v.length > max ? null : v
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

const isFormType = (v: unknown): v is FormType =>
  typeof v === 'string' && (VALID_FORM_TYPES as readonly string[]).includes(v)

/**
 * The download link for a gated resource, returned only after a valid request so
 * it is never in the page HTML. Null when the resource has none (the team emails it).
 */
async function downloadFor(payload: Awaited<ReturnType<typeof getPayload>>, source: string): Promise<string | null> {
  const m = /^resource:([^/]+)\/(.+)$/.exec(source)
  if (!m) return null
  const res = await payload.find({
    collection: 'resources',
    where: { and: [{ slug: { equals: m[2] } }, { type: { equals: m[1] } }, { isPublished: { equals: true } }] },
    limit: 1,
    depth: 0,
    select: { downloadUrl: true },
  })
  const url = res.docs[0]?.downloadUrl
  return typeof url === 'string' && /^https?:\/\//.test(url) ? url : null
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  // Origin check: only accept submissions from our own site
  const origin = req.headers.get('origin')
  const allowedOrigins = [
    process.env.NEXT_PUBLIC_SERVER_URL,
    'http://localhost:3000',
    'http://localhost:3001',
    'https://revnator.com',
    'https://www.revnator.com',
  ].filter(Boolean)

  if (origin && !allowedOrigins.includes(origin)) {
    return bad('Unauthorized origin', 403)
  }

  if (isRateLimited(clientIp(req))) {
    return bad('Too many submissions. Please try again in a minute.', 429)
  }

  // Read the body as text so its size is checked before parsing.
  let raw: string
  try {
    raw = await req.text()
  } catch {
    return bad('Could not read the request.')
  }
  if (raw.length > MAX_BODY_BYTES) return bad('The submission is too large.', 413)

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return bad('The request is not valid JSON.')
  }
  if (!isRecord(body)) return bad('The request is not valid JSON.')

  // Honeypot: bots fill hidden fields, real users don't
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ success: true })
  }

  if (!isFormType(body.formType)) return bad('Invalid form type')

  const email = text(body.email, MAX.email)
  if (!email) return bad('Enter a work email.')
  if (!EMAIL.test(email)) return bad('Enter an email address like name@company.com.')

  const firstName = text(body.firstName, MAX.name)
  const lastName = text(body.lastName, MAX.name)
  const company = text(body.company, MAX.company)
  const subject = text(body.subject, MAX.subject)
  const message = text(body.message, MAX.message)
  if (firstName === null || lastName === null || company === null || subject === null || message === null) {
    return bad('One of the fields is too long or not text.')
  }

  const source = typeof body.source === 'string' && SOURCE.test(body.source) ? body.source : 'unknown'
  const teamSize = typeof body.teamSize === 'string' && TEAM_SIZES.includes(body.teamSize) ? body.teamSize : ''

  // Spam check last, so a typo in the email doesn't use up the visitor's token.
  const action = body.formType === 'contact' ? 'contact' : body.formType === 'beta-signup' ? 'signup' : 'resource'
  const ip = req.headers.get('x-nf-client-connection-ip')?.trim() || null
  const check = await verifyTurnstile(body.turnstileToken, action, ip)
  if (!check.ok) {
    return check.reason === 'unavailable'
      ? bad('We could not check the form just now. Please try again in a minute.', 429)
      : bad('We could not confirm you are not a bot. Please try sending the form again.')
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'lead-submissions',
      data: { formType: body.formType, source, firstName, lastName, email, company, teamSize, subject, message, status: 'new' },
    })
    return NextResponse.json({ success: true, file: await downloadFor(payload, source) })
  } catch (error) {
    console.error('Form submission error:', error)
    return bad('Something went wrong. Please try again.', 500)
  }
}
