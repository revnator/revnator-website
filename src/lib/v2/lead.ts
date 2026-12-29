// Client helper for the site's lead forms. Posts to /api/submit-form and turns
// the response into something a form can show: the server's own message for a
// 400 or 429, a generic one otherwise.

export type LeadResult = { ok: true; file: string | null } | { ok: false; status: number; message: string | null }

export async function postLead(body: Record<string, string>): Promise<LeadResult> {
  let r: Response
  try {
    r = await fetch('/api/submit-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    return { ok: false, status: 0, message: null }
  }
  const json: unknown = await r.json().catch(() => null)
  const field = (k: string): unknown =>
    typeof json === 'object' && json !== null && k in json ? (json as Record<string, unknown>)[k] : undefined
  if (r.ok) {
    const file = field('file')
    return { ok: true, file: typeof file === 'string' ? file : null }
  }
  const error = field('error')
  // Only 400 and 429 carry a message written for the visitor.
  const message = (r.status === 400 || r.status === 429) && typeof error === 'string' ? error : null
  return { ok: false, status: r.status, message }
}
