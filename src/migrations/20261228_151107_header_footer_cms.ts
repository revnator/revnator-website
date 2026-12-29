import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "header" ALTER COLUMN "login_text" SET DEFAULT 'Book a demo';
  ALTER TABLE "header" ALTER COLUMN "login_href" SET DEFAULT '/contact?intent=demo';
  ALTER TABLE "header" ALTER COLUMN "primary_cta_text" SET DEFAULT 'Sign up for beta';
  ALTER TABLE "header" ALTER COLUMN "primary_cta_href" SET DEFAULT '/get-started';
  ALTER TABLE "footer" ALTER COLUMN "description" SET DEFAULT 'The revenue accelerator platform for lean teams.';
  ALTER TABLE "header_nav_items_groups_links" ADD COLUMN "before_auto" boolean;
  ALTER TABLE "header_nav_items" ADD COLUMN "feature_link_label" varchar;
  ALTER TABLE "footer_columns_links" ADD COLUMN "before_auto" boolean;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "header" ALTER COLUMN "primary_cta_text" SET DEFAULT 'Book a demo';
  ALTER TABLE "header" ALTER COLUMN "primary_cta_href" SET DEFAULT '/contact?intent=demo';
  ALTER TABLE "header" ALTER COLUMN "login_text" SET DEFAULT 'Log in';
  ALTER TABLE "header" ALTER COLUMN "login_href" SET DEFAULT 'https://app.revnator.com/login';
  ALTER TABLE "footer" ALTER COLUMN "description" SET DEFAULT 'The revenue accelerator platform for lean teams';
  ALTER TABLE "header_nav_items_groups_links" DROP COLUMN "before_auto";
  ALTER TABLE "header_nav_items" DROP COLUMN "feature_link_label";
  ALTER TABLE "footer_columns_links" DROP COLUMN "before_auto";`)
}
