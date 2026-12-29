import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

// Payload 3.82 -> 3.97 security upgrade.
// - media._objectkey: storage plugin folder key for client uploads (null for server uploads).
// - users.reset_password_requested_at: rate-limits password reset requests.
// - 3.97 hashes index names longer than 63 characters instead of truncating them,
//   so one long index on the pricing-compare draft table is renamed.
// Every statement is guarded so a re-run, or a database that already has the change, is a no-op.

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DROP INDEX IF EXISTS "_pages_v_blocks_pricing_compare_groups_rows_values_parent_id_idx";
  ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
  ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone;
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_pricing_compare_groups_rows_values_256bc738_idx" ON "_pages_v_blocks_pricing_compare_groups_rows_values" USING btree ("_parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP INDEX IF EXISTS "_pages_v_blocks_pricing_compare_groups_rows_values_256bc738_idx";
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_pricing_compare_groups_rows_values_parent_id_idx" ON "_pages_v_blocks_pricing_compare_groups_rows_values" USING btree ("_parent_id");
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";
  ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_requested_at";`)
}
