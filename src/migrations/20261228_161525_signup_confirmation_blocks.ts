import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_signup_form_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_signup_form_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_confirmation_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_signup_form_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_signup_form_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_confirmation_settings_background" AS ENUM('default', 'sunken');
  CREATE TABLE "pages_blocks_contact_form_form_teams" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_signup_form_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_signup_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_signup_form_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"form_heading" varchar,
  	"form_submit" varchar,
  	"form_success_title" varchar,
  	"form_success_text" varchar,
  	"form_next_label" varchar,
  	"form_next_href" varchar,
  	"settings_background" "enum_pages_blocks_signup_form_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_confirmation" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"settings_background" "enum_pages_blocks_confirmation_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form_form_teams" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_form_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_signup_form_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"form_heading" varchar,
  	"form_submit" varchar,
  	"form_success_title" varchar,
  	"form_success_text" varchar,
  	"form_next_label" varchar,
  	"form_next_href" varchar,
  	"settings_background" "enum__pages_v_blocks_signup_form_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_confirmation" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_confirmation_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "form_intent_legend" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "form_intent_demo" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "form_intent_question" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "form_message_label" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "form_submit" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "form_success_title" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "form_success_text" varchar;
  ALTER TABLE "pages" ADD COLUMN "meta_no_index" boolean;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "form_intent_legend" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "form_intent_demo" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "form_intent_question" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "form_message_label" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "form_submit" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "form_success_title" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "form_success_text" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_meta_no_index" boolean;
  ALTER TABLE "pages_blocks_contact_form_form_teams" ADD CONSTRAINT "pages_blocks_contact_form_form_teams_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_form_steps" ADD CONSTRAINT "pages_blocks_signup_form_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_form" ADD CONSTRAINT "pages_blocks_signup_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_confirmation" ADD CONSTRAINT "pages_blocks_confirmation_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form_form_teams" ADD CONSTRAINT "_pages_v_blocks_contact_form_form_teams_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_form_steps" ADD CONSTRAINT "_pages_v_blocks_signup_form_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_form" ADD CONSTRAINT "_pages_v_blocks_signup_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_confirmation" ADD CONSTRAINT "_pages_v_blocks_confirmation_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_contact_form_form_teams_order_idx" ON "pages_blocks_contact_form_form_teams" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_form_teams_parent_id_idx" ON "pages_blocks_contact_form_form_teams" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_form_steps_order_idx" ON "pages_blocks_signup_form_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_form_steps_parent_id_idx" ON "pages_blocks_signup_form_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_form_order_idx" ON "pages_blocks_signup_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_form_parent_id_idx" ON "pages_blocks_signup_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_form_path_idx" ON "pages_blocks_signup_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_confirmation_order_idx" ON "pages_blocks_confirmation" USING btree ("_order");
  CREATE INDEX "pages_blocks_confirmation_parent_id_idx" ON "pages_blocks_confirmation" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_confirmation_path_idx" ON "pages_blocks_confirmation" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_form_teams_order_idx" ON "_pages_v_blocks_contact_form_form_teams" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_form_teams_parent_id_idx" ON "_pages_v_blocks_contact_form_form_teams" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_form_steps_order_idx" ON "_pages_v_blocks_signup_form_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_form_steps_parent_id_idx" ON "_pages_v_blocks_signup_form_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_form_order_idx" ON "_pages_v_blocks_signup_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_form_parent_id_idx" ON "_pages_v_blocks_signup_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_form_path_idx" ON "_pages_v_blocks_signup_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_confirmation_order_idx" ON "_pages_v_blocks_confirmation" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_confirmation_parent_id_idx" ON "_pages_v_blocks_confirmation" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_confirmation_path_idx" ON "_pages_v_blocks_confirmation" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_contact_form_form_teams" CASCADE;
  DROP TABLE "pages_blocks_signup_form_steps" CASCADE;
  DROP TABLE "pages_blocks_signup_form" CASCADE;
  DROP TABLE "pages_blocks_confirmation" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form_form_teams" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_form_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_form" CASCADE;
  DROP TABLE "_pages_v_blocks_confirmation" CASCADE;
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "form_intent_legend";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "form_intent_demo";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "form_intent_question";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "form_message_label";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "form_submit";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "form_success_title";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "form_success_text";
  ALTER TABLE "pages" DROP COLUMN "meta_no_index";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "form_intent_legend";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "form_intent_demo";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "form_intent_question";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "form_message_label";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "form_submit";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "form_success_title";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "form_success_text";
  ALTER TABLE "_pages_v" DROP COLUMN "version_meta_no_index";
  DROP TYPE "public"."enum_pages_blocks_signup_form_head_layout";
  DROP TYPE "public"."enum_pages_blocks_signup_form_settings_background";
  DROP TYPE "public"."enum_pages_blocks_confirmation_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_signup_form_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_signup_form_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_confirmation_settings_background";`)
}
