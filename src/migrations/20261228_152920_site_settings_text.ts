import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_closing_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_form_text_contact_teams" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_form_text_resource_team_sizes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_not_found_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "closing_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "closing_lead" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_name" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_first_name" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_last_name" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_email" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_company" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_team" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_team_size" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_choose" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_labels_optional" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_messages_name_required" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_messages_first_name_required" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_messages_email_required" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_messages_email_invalid" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_messages_sending" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_messages_privacy_link_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_messages_privacy_href" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_intent_legend" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_intent_demo" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_intent_question" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_message_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_submit" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_error" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_privacy_note" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_success_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_contact_success_text" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_resource_error" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_resource_privacy_note" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_resource_success_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_resource_success_file" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_resource_open_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_resource_success_email" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_heading" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_submit" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_error" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_privacy_note" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_success_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_success_text" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_next_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "form_text_signup_next_href" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "not_found_code" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "not_found_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "not_found_lead" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "not_found_button_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "not_found_button_href" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "error_page_eyebrow" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "error_page_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "error_page_lead" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "error_page_retry_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "error_page_home_label" varchar;
  ALTER TABLE "site_settings_closing_steps" ADD CONSTRAINT "site_settings_closing_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_form_text_contact_teams" ADD CONSTRAINT "site_settings_form_text_contact_teams_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_form_text_resource_team_sizes" ADD CONSTRAINT "site_settings_form_text_resource_team_sizes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_not_found_links" ADD CONSTRAINT "site_settings_not_found_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_closing_steps_order_idx" ON "site_settings_closing_steps" USING btree ("_order");
  CREATE INDEX "site_settings_closing_steps_parent_id_idx" ON "site_settings_closing_steps" USING btree ("_parent_id");
  CREATE INDEX "site_settings_form_text_contact_teams_order_idx" ON "site_settings_form_text_contact_teams" USING btree ("_order");
  CREATE INDEX "site_settings_form_text_contact_teams_parent_id_idx" ON "site_settings_form_text_contact_teams" USING btree ("_parent_id");
  CREATE INDEX "site_settings_form_text_resource_team_sizes_order_idx" ON "site_settings_form_text_resource_team_sizes" USING btree ("_order");
  CREATE INDEX "site_settings_form_text_resource_team_sizes_parent_id_idx" ON "site_settings_form_text_resource_team_sizes" USING btree ("_parent_id");
  CREATE INDEX "site_settings_not_found_links_order_idx" ON "site_settings_not_found_links" USING btree ("_order");
  CREATE INDEX "site_settings_not_found_links_parent_id_idx" ON "site_settings_not_found_links" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_closing_steps" CASCADE;
  DROP TABLE "site_settings_form_text_contact_teams" CASCADE;
  DROP TABLE "site_settings_form_text_resource_team_sizes" CASCADE;
  DROP TABLE "site_settings_not_found_links" CASCADE;
  ALTER TABLE "site_settings" DROP COLUMN "closing_title";
  ALTER TABLE "site_settings" DROP COLUMN "closing_lead";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_name";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_first_name";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_last_name";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_email";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_company";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_team";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_team_size";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_choose";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_labels_optional";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_messages_name_required";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_messages_first_name_required";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_messages_email_required";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_messages_email_invalid";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_messages_sending";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_messages_privacy_link_label";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_messages_privacy_href";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_intent_legend";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_intent_demo";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_intent_question";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_message_label";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_submit";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_error";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_privacy_note";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_success_title";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_contact_success_text";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_resource_error";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_resource_privacy_note";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_resource_success_title";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_resource_success_file";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_resource_open_label";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_resource_success_email";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_heading";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_submit";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_error";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_privacy_note";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_success_title";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_success_text";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_next_label";
  ALTER TABLE "site_settings" DROP COLUMN "form_text_signup_next_href";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_code";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_title";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_lead";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_button_label";
  ALTER TABLE "site_settings" DROP COLUMN "not_found_button_href";
  ALTER TABLE "site_settings" DROP COLUMN "error_page_eyebrow";
  ALTER TABLE "site_settings" DROP COLUMN "error_page_title";
  ALTER TABLE "site_settings" DROP COLUMN "error_page_lead";
  ALTER TABLE "site_settings" DROP COLUMN "error_page_retry_label";
  ALTER TABLE "site_settings" DROP COLUMN "error_page_home_label";`)
}
