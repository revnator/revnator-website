/**
 * Where media files live in the R2 bucket: uploads/<year>/<month>/<file>.
 * Shared by the Media collection (new uploads) and the migration that moves
 * the files uploaded before folders existed.
 */
export const MEDIA_ROOT = 'uploads'

/**
 * The public address of a stored file: CLOUDFLARE_R2_PUBLIC_URL + folder +
 * file name. Used by the storage plugin for `url` fields and by the admin
 * thumbnail. Without R2 (a local checkout with no bucket) it falls back to
 * Payload's own file route.
 */
export function mediaFileURL(filename: string, prefix?: string | null): string {
  const base = process.env.CLOUDFLARE_R2_PUBLIC_URL
  if (!base) return `/api/media/file/${encodeURIComponent(filename)}`
  const parts = [base.replace(/\/$/, '')]
  if (prefix) parts.push(prefix)
  parts.push(encodeURIComponent(filename))
  return parts.join('/')
}

export function mediaFolder(date: Date): string {
  const y = date.getUTCFullYear()
  const m = String(date.getUTCMonth() + 1).padStart(2, '0')
  return `${MEDIA_ROOT}/${y}/${m}`
}

/** "Logo DP (final).PNG" → "logo-dp-final.png". Keeps the extension, drops anything unsafe in a URL. */
export function tidyFilename(name: string): string {
  const dot = name.lastIndexOf('.')
  const base = dot > 0 ? name.slice(0, dot) : name
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, '') : ''
  const slug =
    base
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'file'
  return ext ? `${slug}.${ext}` : slug
}
