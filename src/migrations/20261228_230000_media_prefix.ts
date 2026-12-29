import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Adds the folder ("prefix") column the storage plugin uses for media files.
// Named to sort before the v2 content load, so on a database that is several
// migrations behind, the column exists before any migration uses the Local API.
//
// The column is added without a default first, so files that already exist
// keep an empty folder (they sit at the bucket root until
// 20261229_130000_media_folders moves them). New rows get 'uploads', and the
// Media collection replaces that with uploads/<year>/<month>.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "prefix" varchar;
   ALTER TABLE "media" ALTER COLUMN "prefix" SET DEFAULT 'uploads';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DROP COLUMN "prefix";`)
}
