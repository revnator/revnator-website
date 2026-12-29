import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_statement" ADD COLUMN "labels_revenue" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "labels_volume" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "labels_pricing" varchar;
  ALTER TABLE "pages_blocks_cards" ADD COLUMN "labels_current" varchar;
  ALTER TABLE "pages_blocks_flow" ADD COLUMN "labels_step" varchar;
  ALTER TABLE "pages_blocks_flow" ADD COLUMN "labels_buyer" varchar;
  ALTER TABLE "pages_blocks_flow" ADD COLUMN "labels_automatic" varchar;
  ALTER TABLE "pages_blocks_flow" ADD COLUMN "labels_team" varchar;
  ALTER TABLE "pages_blocks_architecture" ADD COLUMN "labels_sources" varchar;
  ALTER TABLE "pages_blocks_architecture" ADD COLUMN "labels_platform" varchar;
  ALTER TABLE "pages_blocks_roadmap" ADD COLUMN "labels_live" varchar;
  ALTER TABLE "pages_blocks_roadmap" ADD COLUMN "labels_beta" varchar;
  ALTER TABLE "pages_blocks_roadmap" ADD COLUMN "labels_next" varchar;
  ALTER TABLE "pages_blocks_roadmap" ADD COLUMN "labels_planned" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_monthly" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_annual" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_annual_saves" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_currency" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_per_user" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_billed_yearly" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_free_price" varchar;
  ALTER TABLE "pages_blocks_pricing_plans" ADD COLUMN "labels_free_note" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "labels_revenue" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "labels_volume" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "labels_pricing" varchar;
  ALTER TABLE "_pages_v_blocks_cards" ADD COLUMN "labels_current" varchar;
  ALTER TABLE "_pages_v_blocks_flow" ADD COLUMN "labels_step" varchar;
  ALTER TABLE "_pages_v_blocks_flow" ADD COLUMN "labels_buyer" varchar;
  ALTER TABLE "_pages_v_blocks_flow" ADD COLUMN "labels_automatic" varchar;
  ALTER TABLE "_pages_v_blocks_flow" ADD COLUMN "labels_team" varchar;
  ALTER TABLE "_pages_v_blocks_architecture" ADD COLUMN "labels_sources" varchar;
  ALTER TABLE "_pages_v_blocks_architecture" ADD COLUMN "labels_platform" varchar;
  ALTER TABLE "_pages_v_blocks_roadmap" ADD COLUMN "labels_live" varchar;
  ALTER TABLE "_pages_v_blocks_roadmap" ADD COLUMN "labels_beta" varchar;
  ALTER TABLE "_pages_v_blocks_roadmap" ADD COLUMN "labels_next" varchar;
  ALTER TABLE "_pages_v_blocks_roadmap" ADD COLUMN "labels_planned" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_monthly" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_annual" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_annual_saves" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_currency" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_per_user" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_billed_yearly" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_free_price" varchar;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD COLUMN "labels_free_note" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_statement" DROP COLUMN "labels_revenue";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "labels_volume";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "labels_pricing";
  ALTER TABLE "pages_blocks_cards" DROP COLUMN "labels_current";
  ALTER TABLE "pages_blocks_flow" DROP COLUMN "labels_step";
  ALTER TABLE "pages_blocks_flow" DROP COLUMN "labels_buyer";
  ALTER TABLE "pages_blocks_flow" DROP COLUMN "labels_automatic";
  ALTER TABLE "pages_blocks_flow" DROP COLUMN "labels_team";
  ALTER TABLE "pages_blocks_architecture" DROP COLUMN "labels_sources";
  ALTER TABLE "pages_blocks_architecture" DROP COLUMN "labels_platform";
  ALTER TABLE "pages_blocks_roadmap" DROP COLUMN "labels_live";
  ALTER TABLE "pages_blocks_roadmap" DROP COLUMN "labels_beta";
  ALTER TABLE "pages_blocks_roadmap" DROP COLUMN "labels_next";
  ALTER TABLE "pages_blocks_roadmap" DROP COLUMN "labels_planned";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_monthly";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_annual";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_annual_saves";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_currency";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_per_user";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_billed_yearly";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_free_price";
  ALTER TABLE "pages_blocks_pricing_plans" DROP COLUMN "labels_free_note";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "labels_revenue";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "labels_volume";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "labels_pricing";
  ALTER TABLE "_pages_v_blocks_cards" DROP COLUMN "labels_current";
  ALTER TABLE "_pages_v_blocks_flow" DROP COLUMN "labels_step";
  ALTER TABLE "_pages_v_blocks_flow" DROP COLUMN "labels_buyer";
  ALTER TABLE "_pages_v_blocks_flow" DROP COLUMN "labels_automatic";
  ALTER TABLE "_pages_v_blocks_flow" DROP COLUMN "labels_team";
  ALTER TABLE "_pages_v_blocks_architecture" DROP COLUMN "labels_sources";
  ALTER TABLE "_pages_v_blocks_architecture" DROP COLUMN "labels_platform";
  ALTER TABLE "_pages_v_blocks_roadmap" DROP COLUMN "labels_live";
  ALTER TABLE "_pages_v_blocks_roadmap" DROP COLUMN "labels_beta";
  ALTER TABLE "_pages_v_blocks_roadmap" DROP COLUMN "labels_next";
  ALTER TABLE "_pages_v_blocks_roadmap" DROP COLUMN "labels_planned";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_monthly";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_annual";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_annual_saves";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_currency";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_per_user";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_billed_yearly";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_free_price";
  ALTER TABLE "_pages_v_blocks_pricing_plans" DROP COLUMN "labels_free_note";`)
}
