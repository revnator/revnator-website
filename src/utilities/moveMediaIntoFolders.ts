/**
 * Moves media files that were uploaded before folders existed (bucket root)
 * into uploads/<year>/<month>/, by upload date, and records the folder in
 * `media.prefix`.
 *
 * Files are copied, not moved: the old object at the bucket root stays, so a
 * cached page or an outside link to the old address keeps working. The root
 * copies can be deleted in the R2 dashboard once every environment serves the
 * new addresses.
 *
 * Copies get a one-year, immutable Cache-Control header. File names never
 * change after upload (a re-upload gets a new name or a new folder), so this
 * is safe.
 */
import { CopyObjectCommand, HeadObjectCommand, S3Client } from '@aws-sdk/client-s3'

import { mediaFolder } from './mediaFolder'

export const IMMUTABLE = 'public, max-age=31536000, immutable'

type Row = {
  id: number
  filename: string | null
  mime_type: string | null
  created_at: string | Date
  prefix: string | null
  sizes: string[]
}

export type MediaStore = {
  /** Media rows without a folder, with every size's file name. */
  rowsWithoutFolder: () => Promise<Row[]>
  setPrefix: (id: number, prefix: string) => Promise<void>
}

export function r2FromEnv(): { client: S3Client; bucket: string } | null {
  const { CLOUDFLARE_R2_BUCKET, CLOUDFLARE_R2_ENDPOINT, CLOUDFLARE_R2_ACCESS_KEY_ID, CLOUDFLARE_R2_SECRET_ACCESS_KEY } =
    process.env
  if (!CLOUDFLARE_R2_BUCKET || !CLOUDFLARE_R2_ENDPOINT || !CLOUDFLARE_R2_ACCESS_KEY_ID || !CLOUDFLARE_R2_SECRET_ACCESS_KEY) {
    return null
  }
  return {
    bucket: CLOUDFLARE_R2_BUCKET,
    client: new S3Client({
      region: 'auto',
      endpoint: CLOUDFLARE_R2_ENDPOINT,
      forcePathStyle: true,
      credentials: { accessKeyId: CLOUDFLARE_R2_ACCESS_KEY_ID, secretAccessKey: CLOUDFLARE_R2_SECRET_ACCESS_KEY },
    }),
  }
}

const exists = async (client: S3Client, bucket: string, key: string): Promise<boolean> => {
  try {
    await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
    return true
  } catch (err) {
    const status = (err as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode
    if (status === 404) return false
    throw err
  }
}

export async function moveMediaIntoFolders(
  store: MediaStore,
  r2: { client: S3Client; bucket: string },
  log: (message: string) => void,
): Promise<{ moved: number; skipped: number }> {
  const { client, bucket } = r2
  let moved = 0
  let skipped = 0
  for (const row of await store.rowsWithoutFolder()) {
    if (!row.filename) continue
    const folder = mediaFolder(new Date(row.created_at))
    const files = [row.filename, ...row.sizes].filter((f, i, all) => f && all.indexOf(f) === i)
    if (!(await exists(client, bucket, row.filename))) {
      log(`media ${row.id} (${row.filename}): not in bucket ${bucket}, left where it is`)
      skipped++
      continue
    }
    const present = await Promise.all(files.map(async (file) => ((await exists(client, bucket, file)) ? file : null)))
    await Promise.all(
      present
        .filter((file): file is string => Boolean(file))
        .map((file) =>
          client.send(
            new CopyObjectCommand({
              Bucket: bucket,
              // CopySource is "<bucket>/<key>", URL-encoded.
              CopySource: `${bucket}/${encodeURIComponent(file)}`,
              Key: `${folder}/${file}`,
              MetadataDirective: 'REPLACE',
              ContentType: row.mime_type ?? undefined,
              CacheControl: IMMUTABLE,
            }),
          ),
        ),
    )
    await store.setPrefix(row.id, folder)
    moved++
  }
  log(`media moved into folders: ${moved}, skipped: ${skipped}`)
  return { moved, skipped }
}
