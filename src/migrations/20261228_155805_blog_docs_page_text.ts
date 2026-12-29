import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "blog_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"text_eyebrow" varchar,
  	"text_title" varchar,
  	"text_lead" varchar,
  	"text_category_lead_one" varchar,
  	"text_category_lead_many" varchar,
  	"text_all_label" varchar,
  	"text_featured_label" varchar,
  	"text_read_label" varchar,
  	"text_empty_text" varchar,
  	"text_crumb_label" varchar,
  	"text_toc_label" varchar,
  	"text_box_title" varchar,
  	"text_box_text" varchar,
  	"text_box_link_label" varchar,
  	"text_box_link_href" varchar,
  	"text_related_title" varchar,
  	"text_all_articles_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_page_title" varchar,
  	"seo_category_title" varchar,
  	"seo_category_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "docs_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"text_eyebrow" varchar,
  	"text_title" varchar,
  	"text_lead" varchar,
  	"text_count_text" varchar,
  	"text_start_title" varchar,
  	"text_read_label" varchar,
  	"text_topics_title" varchar,
  	"text_home_help" varchar,
  	"text_support_label" varchar,
  	"text_support_href" varchar,
  	"text_crumb_label" varchar,
  	"text_updated_label" varchar,
  	"text_prev_label" varchar,
  	"text_next_label" varchar,
  	"text_page_help" varchar,
  	"text_toc_label" varchar,
  	"text_nav_home" varchar,
  	"text_nav_fold" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "blog_categories" ADD COLUMN "description" varchar;
  ALTER TABLE "blog_categories" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "blog_categories" ADD COLUMN "meta_description" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "blog_page" CASCADE;
  DROP TABLE "docs_page" CASCADE;
  ALTER TABLE "blog_categories" DROP COLUMN "description";
  ALTER TABLE "blog_categories" DROP COLUMN "meta_title";
  ALTER TABLE "blog_categories" DROP COLUMN "meta_description";`)
}
