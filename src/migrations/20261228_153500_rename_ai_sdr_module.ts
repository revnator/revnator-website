import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

// Data only: renames the AI SDR module's slug to revenue-intelligence, so
// /platform/revenue-intelligence has a page and the redirect from
// /platform/ai-sdr (redirects.ts) lands on it. Renaming keeps the document's
// id, so its relationships and edits survive.
//
// Safe on every database: it does nothing when there is no ai-sdr module, or
// when a revenue-intelligence module already exists (a local branch the seed
// already renamed).

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "modules"
    SET "slug" = 'revenue-intelligence', "updated_at" = now()
    WHERE "slug" = 'ai-sdr'
      AND NOT EXISTS (SELECT 1 FROM "modules" WHERE "slug" = 'revenue-intelligence');
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "modules"
    SET "slug" = 'ai-sdr', "updated_at" = now()
    WHERE "slug" = 'revenue-intelligence'
      AND NOT EXISTS (SELECT 1 FROM "modules" WHERE "slug" = 'ai-sdr');
  `)
}
