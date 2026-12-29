import type { CollectionAfterChangeHook, Plugin } from 'payload'
import { CopyObjectCommand } from '@aws-sdk/client-s3'

import { IMMUTABLE, r2FromEnv } from '@/utilities/moveMediaIntoFolders'

/**
 * Gives every newly uploaded media file a one-year, immutable Cache-Control
 * header in R2, so browsers and Cloudflare keep it instead of asking again.
 * The storage plugin uploads without one and offers no option for it.
 *
 * Runs as a plugin after s3Storage, so this hook comes after the one that
 * uploads the files. Each file is copied onto itself with the new header.
 * Safe because a file never changes under the same name: a replacement goes
 * into the current month's folder (src/collections/Media.ts). A failure is
 * logged and never fails the upload.
 */
const setCacheHeaders: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
  // A new file: on create, or when the file was replaced. Alt text and caption edits skip this.
  const newFile = operation === 'create' || previousDoc?.filename !== doc.filename
  // The storage plugin's own follow-up update runs this hook a second time; once is enough.
  if (!newFile || req.context?.mediaCacheHeadersSet) return doc
  req.context = { ...req.context, mediaCacheHeadersSet: true }
  const r2 = r2FromEnv()
  if (!r2) return doc
  const prefix = typeof doc.prefix === 'string' && doc.prefix ? `${doc.prefix}/` : ''
  const sizes = Object.values((doc.sizes ?? {}) as Record<string, { filename?: string | null }>)
  const files = [doc.filename as string | undefined, ...sizes.map((s) => s?.filename)].filter((f): f is string => Boolean(f))
  try {
    await Promise.all(
      files.map((file) =>
        r2.client.send(
          new CopyObjectCommand({
            Bucket: r2.bucket,
            CopySource: `${r2.bucket}/${encodeURIComponent(`${prefix}${file}`).replace(/%2F/g, '/')}`,
            Key: `${prefix}${file}`,
            MetadataDirective: 'REPLACE',
            ContentType: doc.mimeType ?? undefined,
            CacheControl: IMMUTABLE,
          }),
        ),
      ),
    )
  } catch (err) {
    req.payload.logger.warn({ err, msg: `media ${doc.id}: could not set Cache-Control on the uploaded files` })
  }
  return doc
}

export const mediaCacheHeaders: Plugin = (config) => ({
  ...config,
  collections: (config.collections ?? []).map((c) =>
    c.slug === 'media' ? { ...c, hooks: { ...c.hooks, afterChange: [...(c.hooks?.afterChange ?? []), setCacheHeaders] } } : c,
  ),
})
