import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

import { moveMediaIntoFolders, r2FromEnv } from '../utilities/moveMediaIntoFolders'

// Moves the media files uploaded before folders existed into
// uploads/<year>/<month>/ in this environment's R2 bucket and records the
// folder on each row. The files are copied, so the old addresses keep
// working. Uses raw SQL, so it does not depend on the rest of the schema.
//
// Needs the CLOUDFLARE_R2_* variables, which every Netlify context has. A
// database without media rows (CI's fresh database) skips it. If R2 is
// unreachable the migration fails and the deploy stops; the copies already
// made are harmless and the next run makes them again.

const SIZE_COLUMNS = [
  'thumbnail',
  'card',
  'logo',
  'logo_large',
  'favicon',
  'hero_product',
  'feature_screenshot',
  'blog_thumbnail',
  'blog_featured',
  'og_image',
  'avatar',
  'icon',
].map((s) => `"sizes_${s}_filename"`)

export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  const log = (m: string) => payload.logger.info(`media_folders: ${m}`)
  const { rows: count } = await db.execute(
    sql`SELECT count(*)::int AS n FROM "media" WHERE "prefix" IS NULL OR "prefix" = ''`,
  )
  if (!Number(count[0]?.n)) {
    log('no files at the bucket root. Skipped.')
    return
  }
  const r2 = r2FromEnv()
  if (!r2) throw new Error('media_folders: the CLOUDFLARE_R2_* variables are not set, so the files cannot be moved.')

  await moveMediaIntoFolders(
    {
      rowsWithoutFolder: async () => {
        const { rows } = await db.execute(
          sql.raw(
            `SELECT "id", "filename", "mime_type", "created_at", "prefix", ARRAY[${SIZE_COLUMNS.join(', ')}] AS sizes
             FROM "media" WHERE "prefix" IS NULL OR "prefix" = '' ORDER BY "id"`,
          ),
        )
        return rows.map((r) => ({
          id: Number(r.id),
          filename: (r.filename as string | null) ?? null,
          mime_type: (r.mime_type as string | null) ?? null,
          created_at: r.created_at as string,
          prefix: (r.prefix as string | null) ?? null,
          sizes: ((r.sizes as (string | null)[]) ?? []).filter((s): s is string => Boolean(s)),
        }))
      },
      setPrefix: async (id, prefix) => {
        await db.execute(sql`UPDATE "media" SET "prefix" = ${prefix} WHERE "id" = ${id}`)
      },
    },
    r2,
    log,
  )
}

export async function down({ db, payload }: MigrateDownArgs): Promise<void> {
  // The root copies were never deleted, so pointing the rows back at them is enough.
  await db.execute(sql`UPDATE "media" SET "prefix" = NULL WHERE "prefix" LIKE 'uploads/%'`)
  payload.logger.info('media_folders: rows point at the bucket root again; the folder copies stay in R2.')
}
