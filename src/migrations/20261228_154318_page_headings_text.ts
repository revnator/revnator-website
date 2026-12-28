import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "capabilities" ADD COLUMN "page_text_module_index_one" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_module_index_many" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_common_label" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_explore_label" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_loose_label" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_outcomes_title" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_others_label" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_closing_title" varchar;
  ALTER TABLE "capabilities" ADD COLUMN "page_text_closing_lead" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_features_title" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_compare_title" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_compare_label" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_docs_title" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_docs_lead" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_siblings_label" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_others_label" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_closing_title" varchar;
  ALTER TABLE "modules" ADD COLUMN "page_text_closing_lead" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_eyebrow" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_brings_label" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_record_label" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_seen_by" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_seen_by_all" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_jobs_title" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_runs_on" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_changes_title" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_before_label" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_after_label" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_others_label" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_closing_title" varchar;
  ALTER TABLE "solutions" ADD COLUMN "page_text_closing_lead" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "page_text_hero_link_label" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "page_text_hero_link_href" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "page_text_modules_title" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "page_text_all_label" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "page_text_closing_lead" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "capabilities" DROP COLUMN "page_text_module_index_one";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_module_index_many";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_common_label";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_explore_label";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_loose_label";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_outcomes_title";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_others_label";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_closing_title";
  ALTER TABLE "capabilities" DROP COLUMN "page_text_closing_lead";
  ALTER TABLE "modules" DROP COLUMN "page_text_features_title";
  ALTER TABLE "modules" DROP COLUMN "page_text_compare_title";
  ALTER TABLE "modules" DROP COLUMN "page_text_compare_label";
  ALTER TABLE "modules" DROP COLUMN "page_text_docs_title";
  ALTER TABLE "modules" DROP COLUMN "page_text_docs_lead";
  ALTER TABLE "modules" DROP COLUMN "page_text_siblings_label";
  ALTER TABLE "modules" DROP COLUMN "page_text_others_label";
  ALTER TABLE "modules" DROP COLUMN "page_text_closing_title";
  ALTER TABLE "modules" DROP COLUMN "page_text_closing_lead";
  ALTER TABLE "solutions" DROP COLUMN "page_text_eyebrow";
  ALTER TABLE "solutions" DROP COLUMN "page_text_brings_label";
  ALTER TABLE "solutions" DROP COLUMN "page_text_record_label";
  ALTER TABLE "solutions" DROP COLUMN "page_text_seen_by";
  ALTER TABLE "solutions" DROP COLUMN "page_text_seen_by_all";
  ALTER TABLE "solutions" DROP COLUMN "page_text_jobs_title";
  ALTER TABLE "solutions" DROP COLUMN "page_text_runs_on";
  ALTER TABLE "solutions" DROP COLUMN "page_text_changes_title";
  ALTER TABLE "solutions" DROP COLUMN "page_text_before_label";
  ALTER TABLE "solutions" DROP COLUMN "page_text_after_label";
  ALTER TABLE "solutions" DROP COLUMN "page_text_others_label";
  ALTER TABLE "solutions" DROP COLUMN "page_text_closing_title";
  ALTER TABLE "solutions" DROP COLUMN "page_text_closing_lead";
  ALTER TABLE "use_cases" DROP COLUMN "page_text_hero_link_label";
  ALTER TABLE "use_cases" DROP COLUMN "page_text_hero_link_href";
  ALTER TABLE "use_cases" DROP COLUMN "page_text_modules_title";
  ALTER TABLE "use_cases" DROP COLUMN "page_text_all_label";
  ALTER TABLE "use_cases" DROP COLUMN "page_text_closing_lead";`)
}
