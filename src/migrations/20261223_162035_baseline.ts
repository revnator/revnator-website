import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Baseline: the full schema as it existed before migrations were introduced.
 *
 * The production, qual and dev databases were built with Payload's dev-mode schema push,
 * so they already contain every table below. On those databases this migration only
 * records itself as applied. On an empty database (a fresh Neon branch) it creates
 * the whole schema.
 */
export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  const existing = await db.execute(sql`SELECT to_regclass('"public"."users"') AS users_table`)
  if (existing.rows[0]?.users_table) {
    payload.logger.info('Baseline: schema already exists, recording migration as applied.')
    return
  }

  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum_pages_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_archive_populate_by" AS ENUM('collection', 'selection');
  CREATE TYPE "public"."enum_pages_blocks_archive_relation_to" AS ENUM('posts');
  CREATE TYPE "public"."enum_pages_hero_type" AS ENUM('none', 'highImpact', 'mediumImpact', 'lowImpact');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_archive_populate_by" AS ENUM('collection', 'selection');
  CREATE TYPE "public"."enum__pages_v_blocks_archive_relation_to" AS ENUM('posts');
  CREATE TYPE "public"."enum__pages_v_version_hero_type" AS ENUM('none', 'highImpact', 'mediumImpact', 'lowImpact');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_modules_capabilities_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_modules_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_use_cases_pain_cards_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_blog_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_news_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_news_articles_category" AS ENUM('Product Updates', 'Company News', 'Press Releases', 'Funding', 'Awards');
  CREATE TYPE "public"."enum_legal_documents_icon" AS ENUM('Shield', 'FileText', 'Cookie', 'Lock', 'Scale', 'ShieldCheck');
  CREATE TYPE "public"."enum_ebooks_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_webinars_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_whitepapers_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_templates_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_success_stories_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_doc_sections_icon" AS ENUM('Rocket', 'Users', 'Building2', 'Mail', 'GitBranch', 'LayoutDashboard', 'Calendar', 'MessageCircle', 'Sparkles', 'FileText', 'BarChart3', 'Plug', 'Code', 'Shield', 'BookOpen');
  CREATE TYPE "public"."enum_lead_submissions_form_type" AS ENUM('contact', 'ebook', 'whitepaper', 'template', 'webinar', 'beta-signup');
  CREATE TYPE "public"."enum_lead_submissions_status" AS ENUM('new', 'contacted', 'qualified', 'closed');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('media');
  CREATE TYPE "public"."enum_header_main_nav_dropdown_type" AS ENUM('platform', 'salesOS', 'resources', 'company', 'custom');
  CREATE TYPE "public"."enum_header_company_items_icon" AS ENUM('Info', 'Mail', 'Newspaper', 'Shield', 'Briefcase', 'Building2', 'Users');
  CREATE TYPE "public"."enum_header_featured_case_study_icon" AS ENUM('Trophy', 'Award', 'Star', 'TrendingUp');
  CREATE TYPE "public"."enum_header_featured_resource_thumbnail_icon" AS ENUM('BookOpen', 'FileText', 'Video', 'BarChart3', 'Trophy', 'FileCode');
  CREATE TYPE "public"."enum_footer_social_links_platform" AS ENUM('linkedin', 'twitter', 'github', 'youtube', 'facebook', 'instagram');
  CREATE TYPE "public"."enum_home_page_hero_stats_type" AS ENUM('trending-up', 'check-circle');
  CREATE TYPE "public"."enum_home_page_capabilities_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_why_revnator_value_props_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_about_page_values_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_support_page_channels_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_support_page_kb_categories_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_contact_page_contact_options_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TYPE "public"."enum_contact_page_contact_info_blocks_icon" AS ENUM('Activity', 'AlertTriangle', 'ArrowRight', 'AtSign', 'BarChart3', 'Bell', 'BookOpen', 'Brain', 'Briefcase', 'Building2', 'Calendar', 'CheckSquare', 'Clock', 'Code', 'CreditCard', 'Database', 'DollarSign', 'EyeOff', 'FileText', 'Filter', 'GitBranch', 'Globe', 'Hash', 'Heart', 'HelpCircle', 'Layers', 'LayoutDashboard', 'Lightbulb', 'Link', 'ListX', 'Mail', 'MapPin', 'MessageCircle', 'Phone', 'Plug', 'RefreshCw', 'Rocket', 'Search', 'Send', 'Shield', 'Sparkles', 'SplitSquareHorizontal', 'Target', 'TrendingDown', 'TrendingUp', 'Unlink', 'Upload', 'Users', 'Zap');
  CREATE TABLE "pages_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_hero_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_cta_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"rich_text" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_pages_blocks_content_columns_size" DEFAULT 'oneThird',
  	"rich_text" jsonb,
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_content_columns_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"intro_content" jsonb,
  	"populate_by" "enum_pages_blocks_archive_populate_by" DEFAULT 'collection',
  	"relation_to" "enum_pages_blocks_archive_relation_to" DEFAULT 'posts',
  	"limit" numeric DEFAULT 10,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"hero_type" "enum_pages_hero_type" DEFAULT 'lowImpact',
  	"hero_rich_text" jsonb,
  	"hero_media_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"published_at" timestamp(3) with time zone,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_pages_v_version_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_version_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_version_hero_links_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_cta_links_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"rich_text" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__pages_v_blocks_content_columns_size" DEFAULT 'oneThird',
  	"rich_text" jsonb,
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_content_columns_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro_content" jsonb,
  	"populate_by" "enum__pages_v_blocks_archive_populate_by" DEFAULT 'collection',
  	"relation_to" "enum__pages_v_blocks_archive_relation_to" DEFAULT 'posts',
  	"limit" numeric DEFAULT 10,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_hero_type" "enum__pages_v_version_hero_type" DEFAULT 'lowImpact',
  	"version_hero_rich_text" jsonb,
  	"version_hero_media_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "posts_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"hero_image_id" integer,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"published_at" timestamp(3) with time zone,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"categories_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_posts_v_version_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"name" varchar
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_hero_image_id" integer,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"categories_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"caption" jsonb,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_logo_url" varchar,
  	"sizes_logo_width" numeric,
  	"sizes_logo_height" numeric,
  	"sizes_logo_mime_type" varchar,
  	"sizes_logo_filesize" numeric,
  	"sizes_logo_filename" varchar,
  	"sizes_logo_large_url" varchar,
  	"sizes_logo_large_width" numeric,
  	"sizes_logo_large_height" numeric,
  	"sizes_logo_large_mime_type" varchar,
  	"sizes_logo_large_filesize" numeric,
  	"sizes_logo_large_filename" varchar,
  	"sizes_favicon_url" varchar,
  	"sizes_favicon_width" numeric,
  	"sizes_favicon_height" numeric,
  	"sizes_favicon_mime_type" varchar,
  	"sizes_favicon_filesize" numeric,
  	"sizes_favicon_filename" varchar,
  	"sizes_hero_product_url" varchar,
  	"sizes_hero_product_width" numeric,
  	"sizes_hero_product_height" numeric,
  	"sizes_hero_product_mime_type" varchar,
  	"sizes_hero_product_filesize" numeric,
  	"sizes_hero_product_filename" varchar,
  	"sizes_feature_screenshot_url" varchar,
  	"sizes_feature_screenshot_width" numeric,
  	"sizes_feature_screenshot_height" numeric,
  	"sizes_feature_screenshot_mime_type" varchar,
  	"sizes_feature_screenshot_filesize" numeric,
  	"sizes_feature_screenshot_filename" varchar,
  	"sizes_blog_thumbnail_url" varchar,
  	"sizes_blog_thumbnail_width" numeric,
  	"sizes_blog_thumbnail_height" numeric,
  	"sizes_blog_thumbnail_mime_type" varchar,
  	"sizes_blog_thumbnail_filesize" numeric,
  	"sizes_blog_thumbnail_filename" varchar,
  	"sizes_blog_featured_url" varchar,
  	"sizes_blog_featured_width" numeric,
  	"sizes_blog_featured_height" numeric,
  	"sizes_blog_featured_mime_type" varchar,
  	"sizes_blog_featured_filesize" numeric,
  	"sizes_blog_featured_filename" varchar,
  	"sizes_og_image_url" varchar,
  	"sizes_og_image_width" numeric,
  	"sizes_og_image_height" numeric,
  	"sizes_og_image_mime_type" varchar,
  	"sizes_og_image_filesize" numeric,
  	"sizes_og_image_filename" varchar,
  	"sizes_avatar_url" varchar,
  	"sizes_avatar_width" numeric,
  	"sizes_avatar_height" numeric,
  	"sizes_avatar_mime_type" varchar,
  	"sizes_avatar_filesize" numeric,
  	"sizes_avatar_filename" varchar,
  	"sizes_icon_url" varchar,
  	"sizes_icon_width" numeric,
  	"sizes_icon_height" numeric,
  	"sizes_icon_mime_type" varchar,
  	"sizes_icon_filesize" numeric,
  	"sizes_icon_filename" varchar
  );
  
  CREATE TABLE "categories_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"parent_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "modules_card_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "modules_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_modules_capabilities_icon" NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "modules_feature_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "modules_feature_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"heading" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"cta_text" varchar DEFAULT 'Start free trial' NOT NULL,
  	"cta_href" varchar DEFAULT '/get-started' NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "modules_comparison_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "modules_comparison_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "modules_related_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"module_id" integer
  );
  
  CREATE TABLE "modules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"badge" varchar DEFAULT 'MODULE' NOT NULL,
  	"icon" "enum_modules_icon" NOT NULL,
  	"short_description" varchar,
  	"order" numeric DEFAULT 0,
  	"is_published" boolean DEFAULT true,
  	"hero_heading" varchar NOT NULL,
  	"hero_description" varchar NOT NULL,
  	"hero_primary_cta_text" varchar DEFAULT 'Start free trial',
  	"hero_primary_cta_href" varchar DEFAULT '/get-started',
  	"hero_secondary_cta_text" varchar DEFAULT 'See all features',
  	"hero_secondary_cta_href" varchar DEFAULT '#features',
  	"hero_image_id" integer,
  	"comparison_label" varchar DEFAULT 'WHY REVNATOR',
  	"comparison_heading" varchar NOT NULL,
  	"cta_heading" varchar NOT NULL,
  	"cta_subheading" varchar NOT NULL,
  	"cta_primary_text" varchar DEFAULT 'Start free trial',
  	"cta_primary_href" varchar DEFAULT '/get-started',
  	"cta_secondary_text" varchar DEFAULT 'Book a demo',
  	"cta_secondary_href" varchar DEFAULT '/demo',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "use_cases_pain_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_use_cases_pain_cards_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "use_cases_solutions_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "use_cases_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"heading" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "use_cases_related_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"module_id" integer
  );
  
  CREATE TABLE "use_cases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"is_published" boolean DEFAULT true,
  	"badge" varchar DEFAULT 'USE CASE',
  	"hero_heading" varchar NOT NULL,
  	"hero_description" varchar NOT NULL,
  	"primary_cta_text" varchar DEFAULT 'Start free trial',
  	"primary_cta_href" varchar DEFAULT '/get-started',
  	"secondary_cta_text" varchar,
  	"secondary_cta_href" varchar,
  	"hero_image_id" integer,
  	"pain_section_label" varchar DEFAULT 'WHAT YOU''RE FACING',
  	"pain_heading" varchar NOT NULL,
  	"related_modules_label" varchar DEFAULT 'POWERED BY',
  	"related_modules_heading" varchar,
  	"cta_heading" varchar,
  	"cta_subheading" varchar,
  	"cta_primary_text" varchar DEFAULT 'Start free trial',
  	"cta_primary_href" varchar DEFAULT '/get-started',
  	"cta_secondary_text" varchar,
  	"cta_secondary_href" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "industries_built_for_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "industries_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "industries_use_case_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"tag_label" varchar NOT NULL
  );
  
  CREATE TABLE "industries_workflow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "industries_stack_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"module_id" integer NOT NULL,
  	"reason" varchar
  );
  
  CREATE TABLE "industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"is_published" boolean DEFAULT true,
  	"badge" varchar NOT NULL,
  	"hero_heading" varchar NOT NULL,
  	"hero_description" varchar NOT NULL,
  	"primary_cta_text" varchar DEFAULT 'Start free trial',
  	"primary_cta_href" varchar DEFAULT '/get-started',
  	"secondary_cta_text" varchar,
  	"secondary_cta_href" varchar,
  	"built_for_label" varchar DEFAULT 'Trusted by teams of all sizes',
  	"hero_image_id" integer,
  	"social_proof_label" varchar DEFAULT 'BY THE NUMBERS',
  	"use_cases_section_label" varchar,
  	"use_cases_heading" varchar,
  	"workflow_section_label" varchar DEFAULT 'HOW IT WORKS',
  	"workflow_heading" varchar,
  	"workflow_subheading" varchar,
  	"testimonial_quote" varchar NOT NULL,
  	"testimonial_author_name" varchar,
  	"testimonial_author_title" varchar,
  	"testimonial_author_initials" varchar,
  	"stack_label" varchar DEFAULT 'RECOMMENDED STACK',
  	"stack_heading" varchar,
  	"cta_heading" varchar,
  	"cta_subheading" varchar,
  	"cta_primary_text" varchar DEFAULT 'Start free trial',
  	"cta_primary_href" varchar DEFAULT '/get-started',
  	"cta_secondary_text" varchar,
  	"cta_secondary_href" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "blog_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "blog_posts_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "blog_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_blog_posts_status" DEFAULT 'draft' NOT NULL,
  	"published_date" timestamp(3) with time zone NOT NULL,
  	"category_id" integer NOT NULL,
  	"featured_image_id" integer,
  	"excerpt" varchar NOT NULL,
  	"body" jsonb NOT NULL,
  	"read_time" varchar DEFAULT '5 min read',
  	"author_name" varchar DEFAULT 'Revnator Team' NOT NULL,
  	"author_initials" varchar DEFAULT 'RT' NOT NULL,
  	"author_bio" varchar DEFAULT 'Writes about sales, productivity, and building B2B SaaS.',
  	"author_photo_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "blog_posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"blog_posts_id" integer
  );
  
  CREATE TABLE "news_articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_news_articles_status" DEFAULT 'draft' NOT NULL,
  	"published_date" timestamp(3) with time zone NOT NULL,
  	"category" "enum_news_articles_category" NOT NULL,
  	"featured_image_id" integer,
  	"excerpt" varchar NOT NULL,
  	"body" jsonb NOT NULL,
  	"author_name" varchar DEFAULT 'Revnator Team',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "legal_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"icon" "enum_legal_documents_icon",
  	"last_updated" timestamp(3) with time zone NOT NULL,
  	"effective_date" timestamp(3) with time zone NOT NULL,
  	"is_published" boolean DEFAULT true,
  	"body" jsonb NOT NULL,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "ebooks_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "ebooks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_ebooks_status" DEFAULT 'draft' NOT NULL,
  	"description" varchar NOT NULL,
  	"pages" numeric NOT NULL,
  	"read_time" varchar NOT NULL,
  	"body_intro" varchar NOT NULL,
  	"featured_image_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "case_studies_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "case_studies_sections_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "case_studies_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"heading" varchar NOT NULL
  );
  
  CREATE TABLE "case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_case_studies_status" DEFAULT 'draft' NOT NULL,
  	"description" varchar NOT NULL,
  	"company" varchar NOT NULL,
  	"industry" varchar NOT NULL,
  	"quote_text" varchar NOT NULL,
  	"quote_author" varchar NOT NULL,
  	"quote_title" varchar NOT NULL,
  	"featured_image_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "webinars_speakers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"initials" varchar NOT NULL
  );
  
  CREATE TABLE "webinars_learnings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "webinars" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_webinars_status" DEFAULT 'draft' NOT NULL,
  	"description" varchar NOT NULL,
  	"is_upcoming" boolean DEFAULT true,
  	"date" varchar NOT NULL,
  	"time" varchar,
  	"duration" varchar NOT NULL,
  	"registered_count" numeric,
  	"featured_image_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "whitepapers_key_findings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "whitepapers_contents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "whitepapers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_whitepapers_status" DEFAULT 'draft' NOT NULL,
  	"description" varchar NOT NULL,
  	"subtitle" varchar NOT NULL,
  	"pages" numeric NOT NULL,
  	"featured_image_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "templates_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "templates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_templates_status" DEFAULT 'draft' NOT NULL,
  	"description" varchar NOT NULL,
  	"use_case" varchar NOT NULL,
  	"preview" varchar NOT NULL,
  	"featured_image_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "success_stories_snapshot" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "success_stories_qa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "success_stories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_success_stories_status" DEFAULT 'draft' NOT NULL,
  	"description" varchar NOT NULL,
  	"company" varchar NOT NULL,
  	"quote_text" varchar NOT NULL,
  	"quote_author" varchar NOT NULL,
  	"quote_title" varchar NOT NULL,
  	"callout_metric_value" varchar NOT NULL,
  	"callout_metric_context" varchar NOT NULL,
  	"featured_image_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "doc_sections" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"is_published" boolean DEFAULT true,
  	"icon" "enum_doc_sections_icon",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "doc_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"section_id" integer NOT NULL,
  	"order" numeric DEFAULT 0,
  	"is_published" boolean DEFAULT true,
  	"last_updated" timestamp(3) with time zone NOT NULL,
  	"body" jsonb NOT NULL,
  	"previous_page_id" integer,
  	"next_page_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "lead_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_type" "enum_lead_submissions_form_type" NOT NULL,
  	"source" varchar NOT NULL,
  	"first_name" varchar,
  	"last_name" varchar,
  	"email" varchar NOT NULL,
  	"company" varchar,
  	"team_size" varchar,
  	"subject" varchar,
  	"message" varchar,
  	"status" "enum_lead_submissions_status" DEFAULT 'new',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_country" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"message" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_state" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"submit_button_label" varchar,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"confirmation_message" jsonb,
  	"redirect_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "search_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"relation_to" varchar,
  	"category_i_d" varchar,
  	"title" varchar
  );
  
  CREATE TABLE "search" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"priority" numeric,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "search_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"media_id" integer,
  	"categories_id" integer,
  	"users_id" integer,
  	"modules_id" integer,
  	"use_cases_id" integer,
  	"industries_id" integer,
  	"blog_categories_id" integer,
  	"blog_posts_id" integer,
  	"news_articles_id" integer,
  	"legal_documents_id" integer,
  	"ebooks_id" integer,
  	"case_studies_id" integer,
  	"webinars_id" integer,
  	"whitepapers_id" integer,
  	"templates_id" integer,
  	"success_stories_id" integer,
  	"doc_sections_id" integer,
  	"doc_pages_id" integer,
  	"lead_submissions_id" integer,
  	"redirects_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer,
  	"search_id" integer,
  	"payload_folders_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_main_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"has_dropdown" boolean DEFAULT false,
  	"direct_link" varchar,
  	"dropdown_type" "enum_header_main_nav_dropdown_type"
  );
  
  CREATE TABLE "header_use_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header_industries_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header_learn_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header_download_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header_company_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"icon" "enum_header_company_items_icon",
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"use_logo_from_site_settings" boolean DEFAULT true,
  	"logo_override_id" integer,
  	"logo_text" varchar DEFAULT 'Revnator',
  	"show_logo_text" boolean DEFAULT true,
  	"platform_label" varchar DEFAULT 'MODULES',
  	"platform_promo_card_badge" varchar DEFAULT 'NEW',
  	"platform_promo_card_title" varchar DEFAULT 'Explore the full platform',
  	"platform_promo_card_link_text" varchar DEFAULT 'See all features →',
  	"platform_promo_card_href" varchar DEFAULT '/platform',
  	"use_cases_label" varchar DEFAULT 'USE CASES',
  	"industries_label" varchar DEFAULT 'FOR',
  	"featured_case_study_type_label" varchar DEFAULT 'CASE STUDY',
  	"featured_case_study_title" varchar DEFAULT 'How Lighthouse Agency 3x their pipeline with Revnator' NOT NULL,
  	"featured_case_study_href" varchar DEFAULT '/resources/case-studies/lighthouse-agency' NOT NULL,
  	"featured_case_study_icon" "enum_header_featured_case_study_icon" DEFAULT 'Trophy',
  	"footer_link_text" varchar DEFAULT 'Why Revnator →',
  	"footer_link_href" varchar DEFAULT '/why-revnator',
  	"learn_label" varchar DEFAULT 'LEARN',
  	"download_label" varchar DEFAULT 'DOWNLOAD',
  	"featured_resource_type_label" varchar DEFAULT 'EBOOK',
  	"featured_resource_title" varchar DEFAULT 'The 2026 Cold Email Playbook' NOT NULL,
  	"featured_resource_link_text" varchar DEFAULT 'Download free →',
  	"featured_resource_href" varchar DEFAULT '/resources/ebooks/cold-email-playbook' NOT NULL,
  	"featured_resource_thumbnail_icon" "enum_header_featured_resource_thumbnail_icon" DEFAULT 'BookOpen',
  	"view_all_link_text" varchar DEFAULT 'View all resources →',
  	"view_all_link_href" varchar DEFAULT '/resources',
  	"login_text" varchar DEFAULT 'Log in',
  	"login_href" varchar DEFAULT '/login',
  	"primary_cta_text" varchar DEFAULT 'Start free trial',
  	"primary_cta_href" varchar DEFAULT '/get-started',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_footer_social_links_platform" NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_bottom_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"use_logo_from_site_settings" boolean DEFAULT true,
  	"logo_override_id" integer,
  	"show_logo_text" boolean DEFAULT false,
  	"description" varchar DEFAULT 'The all-in-one sales OS for lean B2B teams.',
  	"copyright_text" varchar DEFAULT '© 2026 Revnator. All rights reserved.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Revnator',
  	"tagline" varchar DEFAULT 'B2B Sales OS',
  	"logo_id" integer,
  	"logo_dark_id" integer,
  	"favicon_id" integer,
  	"default_meta_title" varchar DEFAULT 'Revnator — B2B Sales OS',
  	"default_meta_description" varchar DEFAULT 'Revnator is the all-in-one B2B Sales OS that unifies your contacts, accounts, email, pipeline, and revenue operations.',
  	"default_og_image_id" integer,
  	"title_suffix" varchar DEFAULT '| Revnator',
  	"social_links_linkedin" varchar,
  	"social_links_twitter" varchar,
  	"social_links_youtube" varchar,
  	"social_links_github" varchar,
  	"plausible_domain" varchar,
  	"plausible_src" varchar,
  	"google_analytics_id" varchar,
  	"contact_email" varchar,
  	"support_email" varchar,
  	"address" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_page_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"type" "enum_home_page_hero_stats_type" DEFAULT 'trending-up' NOT NULL
  );
  
  CREATE TABLE "home_page_trusted_by_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer
  );
  
  CREATE TABLE "home_page_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_home_page_capabilities_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_feature_showcases_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_feature_showcases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"heading" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_label" varchar NOT NULL,
  	"link_href" varchar NOT NULL,
  	"reverse" boolean DEFAULT false,
  	"image_id" integer
  );
  
  CREATE TABLE "home_page_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"initials" varchar NOT NULL,
  	"avatar_id" integer
  );
  
  CREATE TABLE "home_page_integrations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer
  );
  
  CREATE TABLE "home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_badge" varchar DEFAULT 'REVENUE ACCELERATOR',
  	"hero_headline" varchar DEFAULT 'The sales workspace built for',
  	"hero_headline_accent" varchar DEFAULT 'closers',
  	"hero_subheadline" varchar DEFAULT 'Everything your sales team needs in one place — contacts, email sequences, deal pipeline, calendar, and analytics. No more switching between five tools.',
  	"hero_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"hero_primary_cta_href" varchar DEFAULT '/get-started',
  	"hero_secondary_cta_label" varchar DEFAULT 'Book a demo',
  	"hero_secondary_cta_href" varchar DEFAULT '/demo',
  	"hero_trust_line" varchar DEFAULT 'No credit card required · Free for up to 3 users',
  	"trusted_by_label" varchar DEFAULT 'Trusted by fast-growing sales teams',
  	"capabilities_heading" varchar DEFAULT 'Everything you need to sell',
  	"testimonials_heading" varchar DEFAULT 'What our users say',
  	"integrations_heading" varchar DEFAULT 'Connects with your stack',
  	"integrations_subheading" varchar DEFAULT 'Works with the tools your team already uses',
  	"cta_heading" varchar DEFAULT 'Ready to close more deals?',
  	"cta_subheading" varchar DEFAULT 'Join the early access program. Free for up to 3 users. No credit card required.',
  	"cta_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"cta_primary_cta_href" varchar DEFAULT '/get-started',
  	"cta_secondary_cta_label" varchar DEFAULT 'Book a demo',
  	"cta_secondary_cta_href" varchar DEFAULT '/demo',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pricing_page_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"included" boolean DEFAULT true
  );
  
  CREATE TABLE "pricing_page_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"monthly_price" numeric DEFAULT 0 NOT NULL,
  	"annual_price" numeric DEFAULT 0 NOT NULL,
  	"period" varchar DEFAULT '/user/mo' NOT NULL,
  	"description" varchar NOT NULL,
  	"cta_label" varchar DEFAULT 'Start free trial' NOT NULL,
  	"cta_href" varchar DEFAULT '/get-started' NOT NULL,
  	"highlighted" boolean DEFAULT false
  );
  
  CREATE TABLE "pricing_page_comparison_categories_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"feature" varchar NOT NULL,
  	"free" varchar DEFAULT '—' NOT NULL,
  	"starter" varchar DEFAULT '—' NOT NULL,
  	"growth" varchar DEFAULT '—' NOT NULL,
  	"pro" varchar DEFAULT '—' NOT NULL
  );
  
  CREATE TABLE "pricing_page_comparison_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "pricing_page_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "pricing_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_label" varchar DEFAULT 'PRICING',
  	"hero_heading" varchar DEFAULT 'Simple pricing. No surprises.',
  	"hero_subheading" varchar DEFAULT 'Start free. Upgrade when you''re ready. Every plan includes unlimited contacts.',
  	"hero_trial_note" varchar DEFAULT 'All paid plans include a 14-day free trial. No credit card required.',
  	"enterprise_heading" varchar DEFAULT 'Need more?',
  	"enterprise_description" varchar DEFAULT 'Our Enterprise plan includes custom limits, SSO, SCIM, dedicated onboarding, SLA guarantees, and a dedicated account manager.',
  	"enterprise_cta_label" varchar DEFAULT 'Contact sales',
  	"enterprise_cta_href" varchar DEFAULT '/contact',
  	"comparison_heading" varchar DEFAULT 'Compare plans in detail',
  	"faq_heading" varchar DEFAULT 'Frequently asked questions',
  	"cta_heading" varchar DEFAULT 'Start selling smarter today',
  	"cta_subheading" varchar DEFAULT 'Join thousands of sales teams using Revnator. Free forever for up to 3 users.',
  	"cta_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"cta_primary_cta_href" varchar DEFAULT '/get-started',
  	"cta_secondary_cta_label" varchar DEFAULT 'Book a demo',
  	"cta_secondary_cta_href" varchar DEFAULT '/demo',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "why_revnator_pain_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "why_revnator_without_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"price" varchar NOT NULL
  );
  
  CREATE TABLE "why_revnator_with_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "why_revnator_value_props_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "why_revnator_value_props" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_why_revnator_value_props_icon" NOT NULL,
  	"heading" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "why_revnator_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "why_revnator" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_label" varchar DEFAULT 'WHY REVNATOR',
  	"hero_heading" varchar DEFAULT 'Stop paying for 5 tools that don''t talk to each other',
  	"hero_subheading" varchar DEFAULT 'Revnator replaces your entire sales stack with one connected workspace. CRM, email, pipeline, calendar, and analytics — all in one place.',
  	"hero_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"hero_primary_cta_href" varchar DEFAULT '/get-started',
  	"hero_secondary_cta_label" varchar DEFAULT 'See pricing',
  	"hero_secondary_cta_href" varchar DEFAULT '/pricing',
  	"pain_points_label" varchar DEFAULT 'THE PROBLEM',
  	"pain_points_heading" varchar DEFAULT 'Your sales stack is holding you back',
  	"before_after_label" varchar DEFAULT 'THE SWITCH',
  	"before_after_heading" varchar DEFAULT 'Replace your entire stack',
  	"revnator_price" varchar DEFAULT 'From $0/mo',
  	"value_props_label" varchar DEFAULT 'WHY TEAMS CHOOSE US',
  	"value_props_heading" varchar DEFAULT 'Built for the way you actually sell',
  	"faq_heading" varchar DEFAULT 'Common questions',
  	"cta_heading" varchar DEFAULT 'Ready to simplify your sales stack?',
  	"cta_subheading" varchar DEFAULT 'Start free. No credit card required. Set up in 5 minutes.',
  	"cta_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"cta_primary_cta_href" varchar DEFAULT '/get-started',
  	"cta_secondary_cta_label" varchar DEFAULT 'Compare plans',
  	"cta_secondary_cta_href" varchar DEFAULT '/pricing',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_page_mission_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_milestones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_about_page_values_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "about_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_label" varchar DEFAULT 'ABOUT REVNATOR',
  	"hero_heading" varchar DEFAULT 'Built by a closer, for closers',
  	"hero_subheading" varchar DEFAULT 'Revnator is the sales OS that was born from frustration with bloated tools and fragmented workflows.',
  	"mission_label" varchar DEFAULT 'OUR MISSION',
  	"mission_heading" varchar DEFAULT 'Sales tools should help you sell, not slow you down.',
  	"story_label" varchar DEFAULT 'OUR STORY',
  	"story_heading" varchar DEFAULT 'How we got here',
  	"values_label" varchar DEFAULT 'WHAT WE BELIEVE',
  	"values_heading" varchar DEFAULT 'The principles that guide every decision',
  	"team_label" varchar DEFAULT 'THE TEAM',
  	"team_heading" varchar DEFAULT 'Meet the founder',
  	"team_subheading" varchar DEFAULT 'Revnator is currently a solo-founder operation. We''re growing soon.',
  	"founder_initials" varchar DEFAULT 'S',
  	"founder_name" varchar DEFAULT 'Sabareesh S R',
  	"founder_title" varchar DEFAULT 'Founder & CEO',
  	"founder_bio" varchar,
  	"founder_avatar_id" integer,
  	"cta_heading" varchar DEFAULT 'Join us on the journey',
  	"cta_subheading" varchar DEFAULT 'We''re just getting started. Try Revnator free and see why sales teams love it.',
  	"cta_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"cta_primary_cta_href" varchar DEFAULT '/get-started',
  	"cta_secondary_cta_label" varchar DEFAULT 'Contact us',
  	"cta_secondary_cta_href" varchar DEFAULT '/contact',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "platform_page_connected_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "platform_page_pricing_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"price" varchar NOT NULL
  );
  
  CREATE TABLE "platform_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_badge" varchar DEFAULT 'Platform',
  	"hero_heading" varchar DEFAULT 'One platform. Twelve modules. Zero compromises.',
  	"hero_subheading" varchar DEFAULT 'Every tool your revenue team needs — CRM, outreach, pipeline, calendar, docs, chat, forms, and AI — unified in a single workspace.',
  	"hero_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"hero_primary_cta_href" varchar DEFAULT '/get-started',
  	"hero_secondary_cta_label" varchar DEFAULT 'See pricing',
  	"hero_secondary_cta_href" varchar DEFAULT '/pricing',
  	"grid_label" varchar DEFAULT 'MODULES',
  	"grid_heading" varchar DEFAULT 'Built for every stage of your sales process',
  	"grid_subheading" varchar DEFAULT 'Click any module to explore its features in depth',
  	"connected_label" varchar DEFAULT 'Connected by Design',
  	"connected_heading" varchar DEFAULT 'One workspace. Everything connected.',
  	"connected_subheading" varchar DEFAULT 'Every module shares the same data layer. No syncing, no exports, no broken integrations — just one unified source of truth.',
  	"pricing_label" varchar DEFAULT 'Pricing',
  	"pricing_heading" varchar DEFAULT 'Simple, transparent pricing',
  	"pricing_subheading" varchar DEFAULT 'Start free with up to 3 users. Upgrade when you''re ready.',
  	"cta_heading" varchar DEFAULT 'Ready to unify your revenue stack?',
  	"cta_subheading" varchar DEFAULT 'Free for up to 3 users. No credit card required.',
  	"cta_primary_cta_label" varchar DEFAULT 'Start free trial',
  	"cta_primary_cta_href" varchar DEFAULT '/get-started',
  	"cta_secondary_cta_label" varchar DEFAULT 'Book a demo',
  	"cta_secondary_cta_href" varchar DEFAULT '/demo',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "support_page_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_support_page_channels_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_text" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "support_page_kb_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_support_page_kb_categories_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"article_count" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "support_page_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "support_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_label" varchar DEFAULT 'SUPPORT',
  	"hero_heading" varchar DEFAULT 'How can we help?',
  	"hero_subheading" varchar DEFAULT 'Browse documentation, reach out to our team, or join the community.',
  	"kb_heading" varchar DEFAULT 'Knowledge Base',
  	"faq_heading" varchar DEFAULT 'Frequently asked questions',
  	"cta_heading" varchar DEFAULT 'Still need help?',
  	"cta_subheading" varchar DEFAULT 'Our support team typically responds within 24 hours.',
  	"cta_primary_cta_label" varchar DEFAULT 'Email support',
  	"cta_primary_cta_href" varchar DEFAULT 'mailto:support@revnator.com',
  	"cta_secondary_cta_label" varchar DEFAULT 'Browse docs',
  	"cta_secondary_cta_href" varchar DEFAULT '/docs',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_page_contact_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_contact_page_contact_options_icon" NOT NULL,
  	"title" varchar NOT NULL,
  	"link_label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page_contact_info_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_contact_page_contact_info_blocks_icon" NOT NULL,
  	"label" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page_subject_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_label" varchar DEFAULT 'CONTACT',
  	"hero_heading" varchar DEFAULT 'Get in touch',
  	"hero_subheading" varchar DEFAULT 'Have a question, want a demo, or interested in a partnership? We''d love to hear from you.',
  	"form_heading" varchar DEFAULT 'Send us a message',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "news_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_label" varchar DEFAULT 'NEWSROOM',
  	"heading" varchar DEFAULT 'News & Updates',
  	"subheading" varchar DEFAULT 'Product launches, company milestones, and announcements from the Revnator team.',
  	"press_kit_enabled" boolean DEFAULT true,
  	"press_kit_label" varchar DEFAULT 'FOR JOURNALISTS',
  	"press_kit_heading" varchar DEFAULT 'Looking for media assets?',
  	"press_kit_description" varchar DEFAULT 'Download our press kit including logos, product screenshots, founder photos, and brand guidelines.',
  	"press_kit_button_text" varchar DEFAULT 'Download press kit',
  	"press_kit_button_href" varchar DEFAULT '#',
  	"press_contact_heading" varchar DEFAULT 'Media inquiries',
  	"press_contact_email" varchar DEFAULT 'press@revnator.com',
  	"press_contact_response" varchar DEFAULT 'We typically respond within 12 hours.',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "legal_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Legal documents',
  	"subheading" varchar DEFAULT 'Everything you need to know about how Revnator operates, protects your data, and respects your privacy.',
  	"last_updated_text" varchar DEFAULT 'All documents last updated April 9, 2026',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "resources_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Resources',
  	"subheading" varchar DEFAULT 'Guides, templates, and insights to help your team sell smarter',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_hero_links" ADD CONSTRAINT "pages_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_links" ADD CONSTRAINT "pages_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_columns" ADD CONSTRAINT "pages_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content" ADD CONSTRAINT "pages_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_block" ADD CONSTRAINT "pages_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_block" ADD CONSTRAINT "pages_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_archive" ADD CONSTRAINT "pages_blocks_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_media_id_media_id_fk" FOREIGN KEY ("hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_hero_links" ADD CONSTRAINT "_pages_v_version_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_links" ADD CONSTRAINT "_pages_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_columns" ADD CONSTRAINT "_pages_v_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content" ADD CONSTRAINT "_pages_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_block" ADD CONSTRAINT "_pages_v_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_block" ADD CONSTRAINT "_pages_v_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_archive" ADD CONSTRAINT "_pages_v_blocks_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_hero_media_id_media_id_fk" FOREIGN KEY ("version_hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_populated_authors" ADD CONSTRAINT "posts_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_populated_authors" ADD CONSTRAINT "_posts_v_version_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_breadcrumbs" ADD CONSTRAINT "categories_breadcrumbs_doc_id_categories_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_breadcrumbs" ADD CONSTRAINT "categories_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_card_features" ADD CONSTRAINT "modules_card_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_capabilities" ADD CONSTRAINT "modules_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_feature_blocks_features" ADD CONSTRAINT "modules_feature_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules_feature_blocks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_feature_blocks" ADD CONSTRAINT "modules_feature_blocks_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "modules_feature_blocks" ADD CONSTRAINT "modules_feature_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_comparison_cards" ADD CONSTRAINT "modules_comparison_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_comparison_stats" ADD CONSTRAINT "modules_comparison_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_related_modules" ADD CONSTRAINT "modules_related_modules_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "modules_related_modules" ADD CONSTRAINT "modules_related_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules" ADD CONSTRAINT "modules_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "modules" ADD CONSTRAINT "modules_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "use_cases_pain_cards" ADD CONSTRAINT "use_cases_pain_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases_solutions_features" ADD CONSTRAINT "use_cases_solutions_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases_solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases_solutions" ADD CONSTRAINT "use_cases_solutions_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "use_cases_solutions" ADD CONSTRAINT "use_cases_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases_related_modules" ADD CONSTRAINT "use_cases_related_modules_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "use_cases_related_modules" ADD CONSTRAINT "use_cases_related_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases" ADD CONSTRAINT "use_cases_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "use_cases" ADD CONSTRAINT "use_cases_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_built_for_tags" ADD CONSTRAINT "industries_built_for_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_stats" ADD CONSTRAINT "industries_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_use_case_cards" ADD CONSTRAINT "industries_use_case_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_workflow_steps" ADD CONSTRAINT "industries_workflow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_stack_modules" ADD CONSTRAINT "industries_stack_modules_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_stack_modules" ADD CONSTRAINT "industries_stack_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts_tags" ADD CONSTRAINT "blog_posts_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_category_id_blog_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."blog_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_author_photo_id_media_id_fk" FOREIGN KEY ("author_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts_rels" ADD CONSTRAINT "blog_posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts_rels" ADD CONSTRAINT "blog_posts_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_articles" ADD CONSTRAINT "news_articles_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_articles" ADD CONSTRAINT "news_articles_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_documents" ADD CONSTRAINT "legal_documents_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ebooks_chapters" ADD CONSTRAINT "ebooks_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ebooks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ebooks" ADD CONSTRAINT "ebooks_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ebooks" ADD CONSTRAINT "ebooks_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_metrics" ADD CONSTRAINT "case_studies_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_sections_paragraphs" ADD CONSTRAINT "case_studies_sections_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_sections" ADD CONSTRAINT "case_studies_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "webinars_speakers" ADD CONSTRAINT "webinars_speakers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."webinars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "webinars_learnings" ADD CONSTRAINT "webinars_learnings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."webinars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "webinars" ADD CONSTRAINT "webinars_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "webinars" ADD CONSTRAINT "webinars_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "whitepapers_key_findings" ADD CONSTRAINT "whitepapers_key_findings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."whitepapers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "whitepapers_contents" ADD CONSTRAINT "whitepapers_contents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."whitepapers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "whitepapers" ADD CONSTRAINT "whitepapers_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "whitepapers" ADD CONSTRAINT "whitepapers_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "templates_included" ADD CONSTRAINT "templates_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "templates" ADD CONSTRAINT "templates_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "templates" ADD CONSTRAINT "templates_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "success_stories_snapshot" ADD CONSTRAINT "success_stories_snapshot_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."success_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "success_stories_qa" ADD CONSTRAINT "success_stories_qa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."success_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "success_stories" ADD CONSTRAINT "success_stories_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "success_stories" ADD CONSTRAINT "success_stories_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "doc_pages" ADD CONSTRAINT "doc_pages_section_id_doc_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."doc_sections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "doc_pages" ADD CONSTRAINT "doc_pages_previous_page_id_doc_pages_id_fk" FOREIGN KEY ("previous_page_id") REFERENCES "public"."doc_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "doc_pages" ADD CONSTRAINT "doc_pages_next_page_id_doc_pages_id_fk" FOREIGN KEY ("next_page_id") REFERENCES "public"."doc_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "doc_pages" ADD CONSTRAINT "doc_pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_country" ADD CONSTRAINT "forms_blocks_country_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_state" ADD CONSTRAINT "forms_blocks_state_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "search_categories" ADD CONSTRAINT "search_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search" ADD CONSTRAINT "search_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_use_cases_fk" FOREIGN KEY ("use_cases_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_categories_fk" FOREIGN KEY ("blog_categories_id") REFERENCES "public"."blog_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_articles_fk" FOREIGN KEY ("news_articles_id") REFERENCES "public"."news_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_legal_documents_fk" FOREIGN KEY ("legal_documents_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ebooks_fk" FOREIGN KEY ("ebooks_id") REFERENCES "public"."ebooks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_webinars_fk" FOREIGN KEY ("webinars_id") REFERENCES "public"."webinars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_whitepapers_fk" FOREIGN KEY ("whitepapers_id") REFERENCES "public"."whitepapers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_templates_fk" FOREIGN KEY ("templates_id") REFERENCES "public"."templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_success_stories_fk" FOREIGN KEY ("success_stories_id") REFERENCES "public"."success_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_doc_sections_fk" FOREIGN KEY ("doc_sections_id") REFERENCES "public"."doc_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_doc_pages_fk" FOREIGN KEY ("doc_pages_id") REFERENCES "public"."doc_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lead_submissions_fk" FOREIGN KEY ("lead_submissions_id") REFERENCES "public"."lead_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_search_fk" FOREIGN KEY ("search_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_main_nav" ADD CONSTRAINT "header_main_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_use_cases_items" ADD CONSTRAINT "header_use_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_industries_items" ADD CONSTRAINT "header_industries_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_learn_items" ADD CONSTRAINT "header_learn_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_download_items" ADD CONSTRAINT "header_download_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_company_items" ADD CONSTRAINT "header_company_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_override_id_media_id_fk" FOREIGN KEY ("logo_override_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_social_links" ADD CONSTRAINT "footer_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_bottom_links" ADD CONSTRAINT "footer_bottom_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_logo_override_id_media_id_fk" FOREIGN KEY ("logo_override_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_dark_id_media_id_fk" FOREIGN KEY ("logo_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_favicon_id_media_id_fk" FOREIGN KEY ("favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_og_image_id_media_id_fk" FOREIGN KEY ("default_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_hero_stats" ADD CONSTRAINT "home_page_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_trusted_by_logos" ADD CONSTRAINT "home_page_trusted_by_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_trusted_by_logos" ADD CONSTRAINT "home_page_trusted_by_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_capabilities" ADD CONSTRAINT "home_page_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_feature_showcases_bullets" ADD CONSTRAINT "home_page_feature_showcases_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page_feature_showcases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_feature_showcases" ADD CONSTRAINT "home_page_feature_showcases_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_feature_showcases" ADD CONSTRAINT "home_page_feature_showcases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_stats" ADD CONSTRAINT "home_page_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_testimonials" ADD CONSTRAINT "home_page_testimonials_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_testimonials" ADD CONSTRAINT "home_page_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_integrations" ADD CONSTRAINT "home_page_integrations_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_integrations" ADD CONSTRAINT "home_page_integrations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pricing_page_plans_features" ADD CONSTRAINT "pricing_page_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_page_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_page_plans" ADD CONSTRAINT "pricing_page_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_page_comparison_categories_rows" ADD CONSTRAINT "pricing_page_comparison_categories_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_page_comparison_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_page_comparison_categories" ADD CONSTRAINT "pricing_page_comparison_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_page_faqs" ADD CONSTRAINT "pricing_page_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_page" ADD CONSTRAINT "pricing_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "why_revnator_pain_points" ADD CONSTRAINT "why_revnator_pain_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."why_revnator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "why_revnator_without_tools" ADD CONSTRAINT "why_revnator_without_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."why_revnator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "why_revnator_with_capabilities" ADD CONSTRAINT "why_revnator_with_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."why_revnator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "why_revnator_value_props_bullets" ADD CONSTRAINT "why_revnator_value_props_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."why_revnator_value_props"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "why_revnator_value_props" ADD CONSTRAINT "why_revnator_value_props_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."why_revnator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "why_revnator_faqs" ADD CONSTRAINT "why_revnator_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."why_revnator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "why_revnator" ADD CONSTRAINT "why_revnator_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page_mission_paragraphs" ADD CONSTRAINT "about_page_mission_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_milestones" ADD CONSTRAINT "about_page_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_values" ADD CONSTRAINT "about_page_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_founder_avatar_id_media_id_fk" FOREIGN KEY ("founder_avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "platform_page_connected_stats" ADD CONSTRAINT "platform_page_connected_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platform_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platform_page_pricing_pills" ADD CONSTRAINT "platform_page_pricing_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."platform_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "platform_page" ADD CONSTRAINT "platform_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_page_channels" ADD CONSTRAINT "support_page_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."support_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_page_kb_categories" ADD CONSTRAINT "support_page_kb_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."support_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_page_faqs" ADD CONSTRAINT "support_page_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."support_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_page" ADD CONSTRAINT "support_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page_contact_options" ADD CONSTRAINT "contact_page_contact_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_contact_info_blocks" ADD CONSTRAINT "contact_page_contact_info_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_subject_options" ADD CONSTRAINT "contact_page_subject_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_page" ADD CONSTRAINT "news_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_page" ADD CONSTRAINT "legal_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "resources_page" ADD CONSTRAINT "resources_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_hero_links_order_idx" ON "pages_hero_links" USING btree ("_order");
  CREATE INDEX "pages_hero_links_parent_id_idx" ON "pages_hero_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_links_order_idx" ON "pages_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_links_parent_id_idx" ON "pages_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_content_columns_order_idx" ON "pages_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_columns_parent_id_idx" ON "pages_blocks_content_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_order_idx" ON "pages_blocks_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_parent_id_idx" ON "pages_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_path_idx" ON "pages_blocks_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_block_order_idx" ON "pages_blocks_media_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_block_parent_id_idx" ON "pages_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_block_path_idx" ON "pages_blocks_media_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_block_media_idx" ON "pages_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "pages_blocks_archive_order_idx" ON "pages_blocks_archive" USING btree ("_order");
  CREATE INDEX "pages_blocks_archive_parent_id_idx" ON "pages_blocks_archive" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_archive_path_idx" ON "pages_blocks_archive" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_order_idx" ON "pages_blocks_form_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_block_parent_id_idx" ON "pages_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_block_path_idx" ON "pages_blocks_form_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_form_idx" ON "pages_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "pages_hero_hero_media_idx" ON "pages" USING btree ("hero_media_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "pages_rels_categories_id_idx" ON "pages_rels" USING btree ("categories_id");
  CREATE INDEX "_pages_v_version_hero_links_order_idx" ON "_pages_v_version_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_version_hero_links_parent_id_idx" ON "_pages_v_version_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_links_order_idx" ON "_pages_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_links_parent_id_idx" ON "_pages_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_content_columns_order_idx" ON "_pages_v_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_columns_parent_id_idx" ON "_pages_v_blocks_content_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_order_idx" ON "_pages_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_parent_id_idx" ON "_pages_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_path_idx" ON "_pages_v_blocks_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_block_order_idx" ON "_pages_v_blocks_media_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_block_parent_id_idx" ON "_pages_v_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_block_path_idx" ON "_pages_v_blocks_media_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_block_media_idx" ON "_pages_v_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_archive_order_idx" ON "_pages_v_blocks_archive" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_archive_parent_id_idx" ON "_pages_v_blocks_archive" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_archive_path_idx" ON "_pages_v_blocks_archive" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_order_idx" ON "_pages_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_block_parent_id_idx" ON "_pages_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_block_path_idx" ON "_pages_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_form_idx" ON "_pages_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_hero_version_hero_media_idx" ON "_pages_v" USING btree ("version_hero_media_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_rels_categories_id_idx" ON "_pages_v_rels" USING btree ("categories_id");
  CREATE INDEX "posts_populated_authors_order_idx" ON "posts_populated_authors" USING btree ("_order");
  CREATE INDEX "posts_populated_authors_parent_id_idx" ON "posts_populated_authors" USING btree ("_parent_id");
  CREATE INDEX "posts_hero_image_idx" ON "posts" USING btree ("hero_image_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
  CREATE INDEX "posts_rels_users_id_idx" ON "posts_rels" USING btree ("users_id");
  CREATE INDEX "_posts_v_version_populated_authors_order_idx" ON "_posts_v_version_populated_authors" USING btree ("_order");
  CREATE INDEX "_posts_v_version_populated_authors_parent_id_idx" ON "_posts_v_version_populated_authors" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_hero_image_idx" ON "_posts_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
  CREATE INDEX "_posts_v_rels_users_id_idx" ON "_posts_v_rels" USING btree ("users_id");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_logo_sizes_logo_filename_idx" ON "media" USING btree ("sizes_logo_filename");
  CREATE INDEX "media_sizes_logo_large_sizes_logo_large_filename_idx" ON "media" USING btree ("sizes_logo_large_filename");
  CREATE INDEX "media_sizes_favicon_sizes_favicon_filename_idx" ON "media" USING btree ("sizes_favicon_filename");
  CREATE INDEX "media_sizes_hero_product_sizes_hero_product_filename_idx" ON "media" USING btree ("sizes_hero_product_filename");
  CREATE INDEX "media_sizes_feature_screenshot_sizes_feature_screenshot__idx" ON "media" USING btree ("sizes_feature_screenshot_filename");
  CREATE INDEX "media_sizes_blog_thumbnail_sizes_blog_thumbnail_filename_idx" ON "media" USING btree ("sizes_blog_thumbnail_filename");
  CREATE INDEX "media_sizes_blog_featured_sizes_blog_featured_filename_idx" ON "media" USING btree ("sizes_blog_featured_filename");
  CREATE INDEX "media_sizes_og_image_sizes_og_image_filename_idx" ON "media" USING btree ("sizes_og_image_filename");
  CREATE INDEX "media_sizes_avatar_sizes_avatar_filename_idx" ON "media" USING btree ("sizes_avatar_filename");
  CREATE INDEX "media_sizes_icon_sizes_icon_filename_idx" ON "media" USING btree ("sizes_icon_filename");
  CREATE INDEX "categories_breadcrumbs_order_idx" ON "categories_breadcrumbs" USING btree ("_order");
  CREATE INDEX "categories_breadcrumbs_parent_id_idx" ON "categories_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "categories_breadcrumbs_doc_idx" ON "categories_breadcrumbs" USING btree ("doc_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_parent_idx" ON "categories" USING btree ("parent_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "modules_card_features_order_idx" ON "modules_card_features" USING btree ("_order");
  CREATE INDEX "modules_card_features_parent_id_idx" ON "modules_card_features" USING btree ("_parent_id");
  CREATE INDEX "modules_capabilities_order_idx" ON "modules_capabilities" USING btree ("_order");
  CREATE INDEX "modules_capabilities_parent_id_idx" ON "modules_capabilities" USING btree ("_parent_id");
  CREATE INDEX "modules_feature_blocks_features_order_idx" ON "modules_feature_blocks_features" USING btree ("_order");
  CREATE INDEX "modules_feature_blocks_features_parent_id_idx" ON "modules_feature_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "modules_feature_blocks_order_idx" ON "modules_feature_blocks" USING btree ("_order");
  CREATE INDEX "modules_feature_blocks_parent_id_idx" ON "modules_feature_blocks" USING btree ("_parent_id");
  CREATE INDEX "modules_feature_blocks_image_idx" ON "modules_feature_blocks" USING btree ("image_id");
  CREATE INDEX "modules_comparison_cards_order_idx" ON "modules_comparison_cards" USING btree ("_order");
  CREATE INDEX "modules_comparison_cards_parent_id_idx" ON "modules_comparison_cards" USING btree ("_parent_id");
  CREATE INDEX "modules_comparison_stats_order_idx" ON "modules_comparison_stats" USING btree ("_order");
  CREATE INDEX "modules_comparison_stats_parent_id_idx" ON "modules_comparison_stats" USING btree ("_parent_id");
  CREATE INDEX "modules_related_modules_order_idx" ON "modules_related_modules" USING btree ("_order");
  CREATE INDEX "modules_related_modules_parent_id_idx" ON "modules_related_modules" USING btree ("_parent_id");
  CREATE INDEX "modules_related_modules_module_idx" ON "modules_related_modules" USING btree ("module_id");
  CREATE INDEX "modules_hero_image_idx" ON "modules" USING btree ("hero_image_id");
  CREATE INDEX "modules_meta_meta_image_idx" ON "modules" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "modules_slug_idx" ON "modules" USING btree ("slug");
  CREATE INDEX "modules_updated_at_idx" ON "modules" USING btree ("updated_at");
  CREATE INDEX "modules_created_at_idx" ON "modules" USING btree ("created_at");
  CREATE INDEX "use_cases_pain_cards_order_idx" ON "use_cases_pain_cards" USING btree ("_order");
  CREATE INDEX "use_cases_pain_cards_parent_id_idx" ON "use_cases_pain_cards" USING btree ("_parent_id");
  CREATE INDEX "use_cases_solutions_features_order_idx" ON "use_cases_solutions_features" USING btree ("_order");
  CREATE INDEX "use_cases_solutions_features_parent_id_idx" ON "use_cases_solutions_features" USING btree ("_parent_id");
  CREATE INDEX "use_cases_solutions_order_idx" ON "use_cases_solutions" USING btree ("_order");
  CREATE INDEX "use_cases_solutions_parent_id_idx" ON "use_cases_solutions" USING btree ("_parent_id");
  CREATE INDEX "use_cases_solutions_image_idx" ON "use_cases_solutions" USING btree ("image_id");
  CREATE INDEX "use_cases_related_modules_order_idx" ON "use_cases_related_modules" USING btree ("_order");
  CREATE INDEX "use_cases_related_modules_parent_id_idx" ON "use_cases_related_modules" USING btree ("_parent_id");
  CREATE INDEX "use_cases_related_modules_module_idx" ON "use_cases_related_modules" USING btree ("module_id");
  CREATE INDEX "use_cases_hero_image_idx" ON "use_cases" USING btree ("hero_image_id");
  CREATE INDEX "use_cases_meta_meta_image_idx" ON "use_cases" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "use_cases_slug_idx" ON "use_cases" USING btree ("slug");
  CREATE INDEX "use_cases_updated_at_idx" ON "use_cases" USING btree ("updated_at");
  CREATE INDEX "use_cases_created_at_idx" ON "use_cases" USING btree ("created_at");
  CREATE INDEX "industries_built_for_tags_order_idx" ON "industries_built_for_tags" USING btree ("_order");
  CREATE INDEX "industries_built_for_tags_parent_id_idx" ON "industries_built_for_tags" USING btree ("_parent_id");
  CREATE INDEX "industries_stats_order_idx" ON "industries_stats" USING btree ("_order");
  CREATE INDEX "industries_stats_parent_id_idx" ON "industries_stats" USING btree ("_parent_id");
  CREATE INDEX "industries_use_case_cards_order_idx" ON "industries_use_case_cards" USING btree ("_order");
  CREATE INDEX "industries_use_case_cards_parent_id_idx" ON "industries_use_case_cards" USING btree ("_parent_id");
  CREATE INDEX "industries_workflow_steps_order_idx" ON "industries_workflow_steps" USING btree ("_order");
  CREATE INDEX "industries_workflow_steps_parent_id_idx" ON "industries_workflow_steps" USING btree ("_parent_id");
  CREATE INDEX "industries_stack_modules_order_idx" ON "industries_stack_modules" USING btree ("_order");
  CREATE INDEX "industries_stack_modules_parent_id_idx" ON "industries_stack_modules" USING btree ("_parent_id");
  CREATE INDEX "industries_stack_modules_module_idx" ON "industries_stack_modules" USING btree ("module_id");
  CREATE INDEX "industries_hero_image_idx" ON "industries" USING btree ("hero_image_id");
  CREATE INDEX "industries_meta_meta_image_idx" ON "industries" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "industries_slug_idx" ON "industries" USING btree ("slug");
  CREATE INDEX "industries_updated_at_idx" ON "industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "industries" USING btree ("created_at");
  CREATE UNIQUE INDEX "blog_categories_name_idx" ON "blog_categories" USING btree ("name");
  CREATE UNIQUE INDEX "blog_categories_slug_idx" ON "blog_categories" USING btree ("slug");
  CREATE INDEX "blog_categories_updated_at_idx" ON "blog_categories" USING btree ("updated_at");
  CREATE INDEX "blog_categories_created_at_idx" ON "blog_categories" USING btree ("created_at");
  CREATE INDEX "blog_posts_tags_order_idx" ON "blog_posts_tags" USING btree ("_order");
  CREATE INDEX "blog_posts_tags_parent_id_idx" ON "blog_posts_tags" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_category_idx" ON "blog_posts" USING btree ("category_id");
  CREATE INDEX "blog_posts_featured_image_idx" ON "blog_posts" USING btree ("featured_image_id");
  CREATE INDEX "blog_posts_author_photo_idx" ON "blog_posts" USING btree ("author_photo_id");
  CREATE INDEX "blog_posts_meta_meta_image_idx" ON "blog_posts" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "blog_posts_slug_idx" ON "blog_posts" USING btree ("slug");
  CREATE INDEX "blog_posts_updated_at_idx" ON "blog_posts" USING btree ("updated_at");
  CREATE INDEX "blog_posts_created_at_idx" ON "blog_posts" USING btree ("created_at");
  CREATE INDEX "blog_posts_rels_order_idx" ON "blog_posts_rels" USING btree ("order");
  CREATE INDEX "blog_posts_rels_parent_idx" ON "blog_posts_rels" USING btree ("parent_id");
  CREATE INDEX "blog_posts_rels_path_idx" ON "blog_posts_rels" USING btree ("path");
  CREATE INDEX "blog_posts_rels_blog_posts_id_idx" ON "blog_posts_rels" USING btree ("blog_posts_id");
  CREATE INDEX "news_articles_featured_image_idx" ON "news_articles" USING btree ("featured_image_id");
  CREATE INDEX "news_articles_meta_meta_image_idx" ON "news_articles" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "news_articles_slug_idx" ON "news_articles" USING btree ("slug");
  CREATE INDEX "news_articles_updated_at_idx" ON "news_articles" USING btree ("updated_at");
  CREATE INDEX "news_articles_created_at_idx" ON "news_articles" USING btree ("created_at");
  CREATE INDEX "legal_documents_meta_meta_image_idx" ON "legal_documents" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "legal_documents_slug_idx" ON "legal_documents" USING btree ("slug");
  CREATE INDEX "legal_documents_updated_at_idx" ON "legal_documents" USING btree ("updated_at");
  CREATE INDEX "legal_documents_created_at_idx" ON "legal_documents" USING btree ("created_at");
  CREATE INDEX "ebooks_chapters_order_idx" ON "ebooks_chapters" USING btree ("_order");
  CREATE INDEX "ebooks_chapters_parent_id_idx" ON "ebooks_chapters" USING btree ("_parent_id");
  CREATE INDEX "ebooks_featured_image_idx" ON "ebooks" USING btree ("featured_image_id");
  CREATE INDEX "ebooks_meta_meta_image_idx" ON "ebooks" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "ebooks_slug_idx" ON "ebooks" USING btree ("slug");
  CREATE INDEX "ebooks_updated_at_idx" ON "ebooks" USING btree ("updated_at");
  CREATE INDEX "ebooks_created_at_idx" ON "ebooks" USING btree ("created_at");
  CREATE INDEX "case_studies_metrics_order_idx" ON "case_studies_metrics" USING btree ("_order");
  CREATE INDEX "case_studies_metrics_parent_id_idx" ON "case_studies_metrics" USING btree ("_parent_id");
  CREATE INDEX "case_studies_sections_paragraphs_order_idx" ON "case_studies_sections_paragraphs" USING btree ("_order");
  CREATE INDEX "case_studies_sections_paragraphs_parent_id_idx" ON "case_studies_sections_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "case_studies_sections_order_idx" ON "case_studies_sections" USING btree ("_order");
  CREATE INDEX "case_studies_sections_parent_id_idx" ON "case_studies_sections" USING btree ("_parent_id");
  CREATE INDEX "case_studies_featured_image_idx" ON "case_studies" USING btree ("featured_image_id");
  CREATE INDEX "case_studies_meta_meta_image_idx" ON "case_studies" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "case_studies_slug_idx" ON "case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_updated_at_idx" ON "case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "case_studies" USING btree ("created_at");
  CREATE INDEX "webinars_speakers_order_idx" ON "webinars_speakers" USING btree ("_order");
  CREATE INDEX "webinars_speakers_parent_id_idx" ON "webinars_speakers" USING btree ("_parent_id");
  CREATE INDEX "webinars_learnings_order_idx" ON "webinars_learnings" USING btree ("_order");
  CREATE INDEX "webinars_learnings_parent_id_idx" ON "webinars_learnings" USING btree ("_parent_id");
  CREATE INDEX "webinars_featured_image_idx" ON "webinars" USING btree ("featured_image_id");
  CREATE INDEX "webinars_meta_meta_image_idx" ON "webinars" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "webinars_slug_idx" ON "webinars" USING btree ("slug");
  CREATE INDEX "webinars_updated_at_idx" ON "webinars" USING btree ("updated_at");
  CREATE INDEX "webinars_created_at_idx" ON "webinars" USING btree ("created_at");
  CREATE INDEX "whitepapers_key_findings_order_idx" ON "whitepapers_key_findings" USING btree ("_order");
  CREATE INDEX "whitepapers_key_findings_parent_id_idx" ON "whitepapers_key_findings" USING btree ("_parent_id");
  CREATE INDEX "whitepapers_contents_order_idx" ON "whitepapers_contents" USING btree ("_order");
  CREATE INDEX "whitepapers_contents_parent_id_idx" ON "whitepapers_contents" USING btree ("_parent_id");
  CREATE INDEX "whitepapers_featured_image_idx" ON "whitepapers" USING btree ("featured_image_id");
  CREATE INDEX "whitepapers_meta_meta_image_idx" ON "whitepapers" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "whitepapers_slug_idx" ON "whitepapers" USING btree ("slug");
  CREATE INDEX "whitepapers_updated_at_idx" ON "whitepapers" USING btree ("updated_at");
  CREATE INDEX "whitepapers_created_at_idx" ON "whitepapers" USING btree ("created_at");
  CREATE INDEX "templates_included_order_idx" ON "templates_included" USING btree ("_order");
  CREATE INDEX "templates_included_parent_id_idx" ON "templates_included" USING btree ("_parent_id");
  CREATE INDEX "templates_featured_image_idx" ON "templates" USING btree ("featured_image_id");
  CREATE INDEX "templates_meta_meta_image_idx" ON "templates" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "templates_slug_idx" ON "templates" USING btree ("slug");
  CREATE INDEX "templates_updated_at_idx" ON "templates" USING btree ("updated_at");
  CREATE INDEX "templates_created_at_idx" ON "templates" USING btree ("created_at");
  CREATE INDEX "success_stories_snapshot_order_idx" ON "success_stories_snapshot" USING btree ("_order");
  CREATE INDEX "success_stories_snapshot_parent_id_idx" ON "success_stories_snapshot" USING btree ("_parent_id");
  CREATE INDEX "success_stories_qa_order_idx" ON "success_stories_qa" USING btree ("_order");
  CREATE INDEX "success_stories_qa_parent_id_idx" ON "success_stories_qa" USING btree ("_parent_id");
  CREATE INDEX "success_stories_featured_image_idx" ON "success_stories" USING btree ("featured_image_id");
  CREATE INDEX "success_stories_meta_meta_image_idx" ON "success_stories" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "success_stories_slug_idx" ON "success_stories" USING btree ("slug");
  CREATE INDEX "success_stories_updated_at_idx" ON "success_stories" USING btree ("updated_at");
  CREATE INDEX "success_stories_created_at_idx" ON "success_stories" USING btree ("created_at");
  CREATE UNIQUE INDEX "doc_sections_slug_idx" ON "doc_sections" USING btree ("slug");
  CREATE INDEX "doc_sections_updated_at_idx" ON "doc_sections" USING btree ("updated_at");
  CREATE INDEX "doc_sections_created_at_idx" ON "doc_sections" USING btree ("created_at");
  CREATE INDEX "doc_pages_slug_idx" ON "doc_pages" USING btree ("slug");
  CREATE INDEX "doc_pages_section_idx" ON "doc_pages" USING btree ("section_id");
  CREATE INDEX "doc_pages_previous_page_idx" ON "doc_pages" USING btree ("previous_page_id");
  CREATE INDEX "doc_pages_next_page_idx" ON "doc_pages" USING btree ("next_page_id");
  CREATE INDEX "doc_pages_meta_meta_image_idx" ON "doc_pages" USING btree ("meta_image_id");
  CREATE INDEX "doc_pages_updated_at_idx" ON "doc_pages" USING btree ("updated_at");
  CREATE INDEX "doc_pages_created_at_idx" ON "doc_pages" USING btree ("created_at");
  CREATE INDEX "lead_submissions_updated_at_idx" ON "lead_submissions" USING btree ("updated_at");
  CREATE INDEX "lead_submissions_created_at_idx" ON "lead_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE INDEX "forms_blocks_country_order_idx" ON "forms_blocks_country" USING btree ("_order");
  CREATE INDEX "forms_blocks_country_parent_id_idx" ON "forms_blocks_country" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_country_path_idx" ON "forms_blocks_country" USING btree ("_path");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE INDEX "forms_blocks_state_order_idx" ON "forms_blocks_state" USING btree ("_order");
  CREATE INDEX "forms_blocks_state_parent_id_idx" ON "forms_blocks_state" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_state_path_idx" ON "forms_blocks_state" USING btree ("_path");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "search_categories_order_idx" ON "search_categories" USING btree ("_order");
  CREATE INDEX "search_categories_parent_id_idx" ON "search_categories" USING btree ("_parent_id");
  CREATE INDEX "search_slug_idx" ON "search" USING btree ("slug");
  CREATE INDEX "search_meta_meta_image_idx" ON "search" USING btree ("meta_image_id");
  CREATE INDEX "search_updated_at_idx" ON "search" USING btree ("updated_at");
  CREATE INDEX "search_created_at_idx" ON "search" USING btree ("created_at");
  CREATE INDEX "search_rels_order_idx" ON "search_rels" USING btree ("order");
  CREATE INDEX "search_rels_parent_idx" ON "search_rels" USING btree ("parent_id");
  CREATE INDEX "search_rels_path_idx" ON "search_rels" USING btree ("path");
  CREATE INDEX "search_rels_posts_id_idx" ON "search_rels" USING btree ("posts_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_modules_id_idx" ON "payload_locked_documents_rels" USING btree ("modules_id");
  CREATE INDEX "payload_locked_documents_rels_use_cases_id_idx" ON "payload_locked_documents_rels" USING btree ("use_cases_id");
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "payload_locked_documents_rels" USING btree ("industries_id");
  CREATE INDEX "payload_locked_documents_rels_blog_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_categories_id");
  CREATE INDEX "payload_locked_documents_rels_blog_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_posts_id");
  CREATE INDEX "payload_locked_documents_rels_news_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("news_articles_id");
  CREATE INDEX "payload_locked_documents_rels_legal_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("legal_documents_id");
  CREATE INDEX "payload_locked_documents_rels_ebooks_id_idx" ON "payload_locked_documents_rels" USING btree ("ebooks_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_webinars_id_idx" ON "payload_locked_documents_rels" USING btree ("webinars_id");
  CREATE INDEX "payload_locked_documents_rels_whitepapers_id_idx" ON "payload_locked_documents_rels" USING btree ("whitepapers_id");
  CREATE INDEX "payload_locked_documents_rels_templates_id_idx" ON "payload_locked_documents_rels" USING btree ("templates_id");
  CREATE INDEX "payload_locked_documents_rels_success_stories_id_idx" ON "payload_locked_documents_rels" USING btree ("success_stories_id");
  CREATE INDEX "payload_locked_documents_rels_doc_sections_id_idx" ON "payload_locked_documents_rels" USING btree ("doc_sections_id");
  CREATE INDEX "payload_locked_documents_rels_doc_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("doc_pages_id");
  CREATE INDEX "payload_locked_documents_rels_lead_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("lead_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_search_id_idx" ON "payload_locked_documents_rels" USING btree ("search_id");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_main_nav_order_idx" ON "header_main_nav" USING btree ("_order");
  CREATE INDEX "header_main_nav_parent_id_idx" ON "header_main_nav" USING btree ("_parent_id");
  CREATE INDEX "header_use_cases_items_order_idx" ON "header_use_cases_items" USING btree ("_order");
  CREATE INDEX "header_use_cases_items_parent_id_idx" ON "header_use_cases_items" USING btree ("_parent_id");
  CREATE INDEX "header_industries_items_order_idx" ON "header_industries_items" USING btree ("_order");
  CREATE INDEX "header_industries_items_parent_id_idx" ON "header_industries_items" USING btree ("_parent_id");
  CREATE INDEX "header_learn_items_order_idx" ON "header_learn_items" USING btree ("_order");
  CREATE INDEX "header_learn_items_parent_id_idx" ON "header_learn_items" USING btree ("_parent_id");
  CREATE INDEX "header_download_items_order_idx" ON "header_download_items" USING btree ("_order");
  CREATE INDEX "header_download_items_parent_id_idx" ON "header_download_items" USING btree ("_parent_id");
  CREATE INDEX "header_company_items_order_idx" ON "header_company_items" USING btree ("_order");
  CREATE INDEX "header_company_items_parent_id_idx" ON "header_company_items" USING btree ("_parent_id");
  CREATE INDEX "header_logo_override_idx" ON "header" USING btree ("logo_override_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE INDEX "footer_social_links_order_idx" ON "footer_social_links" USING btree ("_order");
  CREATE INDEX "footer_social_links_parent_id_idx" ON "footer_social_links" USING btree ("_parent_id");
  CREATE INDEX "footer_bottom_links_order_idx" ON "footer_bottom_links" USING btree ("_order");
  CREATE INDEX "footer_bottom_links_parent_id_idx" ON "footer_bottom_links" USING btree ("_parent_id");
  CREATE INDEX "footer_logo_override_idx" ON "footer" USING btree ("logo_override_id");
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_logo_dark_idx" ON "site_settings" USING btree ("logo_dark_id");
  CREATE INDEX "site_settings_favicon_idx" ON "site_settings" USING btree ("favicon_id");
  CREATE INDEX "site_settings_default_og_image_idx" ON "site_settings" USING btree ("default_og_image_id");
  CREATE INDEX "home_page_hero_stats_order_idx" ON "home_page_hero_stats" USING btree ("_order");
  CREATE INDEX "home_page_hero_stats_parent_id_idx" ON "home_page_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "home_page_trusted_by_logos_order_idx" ON "home_page_trusted_by_logos" USING btree ("_order");
  CREATE INDEX "home_page_trusted_by_logos_parent_id_idx" ON "home_page_trusted_by_logos" USING btree ("_parent_id");
  CREATE INDEX "home_page_trusted_by_logos_logo_idx" ON "home_page_trusted_by_logos" USING btree ("logo_id");
  CREATE INDEX "home_page_capabilities_order_idx" ON "home_page_capabilities" USING btree ("_order");
  CREATE INDEX "home_page_capabilities_parent_id_idx" ON "home_page_capabilities" USING btree ("_parent_id");
  CREATE INDEX "home_page_feature_showcases_bullets_order_idx" ON "home_page_feature_showcases_bullets" USING btree ("_order");
  CREATE INDEX "home_page_feature_showcases_bullets_parent_id_idx" ON "home_page_feature_showcases_bullets" USING btree ("_parent_id");
  CREATE INDEX "home_page_feature_showcases_order_idx" ON "home_page_feature_showcases" USING btree ("_order");
  CREATE INDEX "home_page_feature_showcases_parent_id_idx" ON "home_page_feature_showcases" USING btree ("_parent_id");
  CREATE INDEX "home_page_feature_showcases_image_idx" ON "home_page_feature_showcases" USING btree ("image_id");
  CREATE INDEX "home_page_stats_order_idx" ON "home_page_stats" USING btree ("_order");
  CREATE INDEX "home_page_stats_parent_id_idx" ON "home_page_stats" USING btree ("_parent_id");
  CREATE INDEX "home_page_testimonials_order_idx" ON "home_page_testimonials" USING btree ("_order");
  CREATE INDEX "home_page_testimonials_parent_id_idx" ON "home_page_testimonials" USING btree ("_parent_id");
  CREATE INDEX "home_page_testimonials_avatar_idx" ON "home_page_testimonials" USING btree ("avatar_id");
  CREATE INDEX "home_page_integrations_order_idx" ON "home_page_integrations" USING btree ("_order");
  CREATE INDEX "home_page_integrations_parent_id_idx" ON "home_page_integrations" USING btree ("_parent_id");
  CREATE INDEX "home_page_integrations_logo_idx" ON "home_page_integrations" USING btree ("logo_id");
  CREATE INDEX "home_page_meta_meta_image_idx" ON "home_page" USING btree ("meta_image_id");
  CREATE INDEX "pricing_page_plans_features_order_idx" ON "pricing_page_plans_features" USING btree ("_order");
  CREATE INDEX "pricing_page_plans_features_parent_id_idx" ON "pricing_page_plans_features" USING btree ("_parent_id");
  CREATE INDEX "pricing_page_plans_order_idx" ON "pricing_page_plans" USING btree ("_order");
  CREATE INDEX "pricing_page_plans_parent_id_idx" ON "pricing_page_plans" USING btree ("_parent_id");
  CREATE INDEX "pricing_page_comparison_categories_rows_order_idx" ON "pricing_page_comparison_categories_rows" USING btree ("_order");
  CREATE INDEX "pricing_page_comparison_categories_rows_parent_id_idx" ON "pricing_page_comparison_categories_rows" USING btree ("_parent_id");
  CREATE INDEX "pricing_page_comparison_categories_order_idx" ON "pricing_page_comparison_categories" USING btree ("_order");
  CREATE INDEX "pricing_page_comparison_categories_parent_id_idx" ON "pricing_page_comparison_categories" USING btree ("_parent_id");
  CREATE INDEX "pricing_page_faqs_order_idx" ON "pricing_page_faqs" USING btree ("_order");
  CREATE INDEX "pricing_page_faqs_parent_id_idx" ON "pricing_page_faqs" USING btree ("_parent_id");
  CREATE INDEX "pricing_page_meta_meta_image_idx" ON "pricing_page" USING btree ("meta_image_id");
  CREATE INDEX "why_revnator_pain_points_order_idx" ON "why_revnator_pain_points" USING btree ("_order");
  CREATE INDEX "why_revnator_pain_points_parent_id_idx" ON "why_revnator_pain_points" USING btree ("_parent_id");
  CREATE INDEX "why_revnator_without_tools_order_idx" ON "why_revnator_without_tools" USING btree ("_order");
  CREATE INDEX "why_revnator_without_tools_parent_id_idx" ON "why_revnator_without_tools" USING btree ("_parent_id");
  CREATE INDEX "why_revnator_with_capabilities_order_idx" ON "why_revnator_with_capabilities" USING btree ("_order");
  CREATE INDEX "why_revnator_with_capabilities_parent_id_idx" ON "why_revnator_with_capabilities" USING btree ("_parent_id");
  CREATE INDEX "why_revnator_value_props_bullets_order_idx" ON "why_revnator_value_props_bullets" USING btree ("_order");
  CREATE INDEX "why_revnator_value_props_bullets_parent_id_idx" ON "why_revnator_value_props_bullets" USING btree ("_parent_id");
  CREATE INDEX "why_revnator_value_props_order_idx" ON "why_revnator_value_props" USING btree ("_order");
  CREATE INDEX "why_revnator_value_props_parent_id_idx" ON "why_revnator_value_props" USING btree ("_parent_id");
  CREATE INDEX "why_revnator_faqs_order_idx" ON "why_revnator_faqs" USING btree ("_order");
  CREATE INDEX "why_revnator_faqs_parent_id_idx" ON "why_revnator_faqs" USING btree ("_parent_id");
  CREATE INDEX "why_revnator_meta_meta_image_idx" ON "why_revnator" USING btree ("meta_image_id");
  CREATE INDEX "about_page_mission_paragraphs_order_idx" ON "about_page_mission_paragraphs" USING btree ("_order");
  CREATE INDEX "about_page_mission_paragraphs_parent_id_idx" ON "about_page_mission_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "about_page_milestones_order_idx" ON "about_page_milestones" USING btree ("_order");
  CREATE INDEX "about_page_milestones_parent_id_idx" ON "about_page_milestones" USING btree ("_parent_id");
  CREATE INDEX "about_page_values_order_idx" ON "about_page_values" USING btree ("_order");
  CREATE INDEX "about_page_values_parent_id_idx" ON "about_page_values" USING btree ("_parent_id");
  CREATE INDEX "about_page_founder_founder_avatar_idx" ON "about_page" USING btree ("founder_avatar_id");
  CREATE INDEX "about_page_meta_meta_image_idx" ON "about_page" USING btree ("meta_image_id");
  CREATE INDEX "platform_page_connected_stats_order_idx" ON "platform_page_connected_stats" USING btree ("_order");
  CREATE INDEX "platform_page_connected_stats_parent_id_idx" ON "platform_page_connected_stats" USING btree ("_parent_id");
  CREATE INDEX "platform_page_pricing_pills_order_idx" ON "platform_page_pricing_pills" USING btree ("_order");
  CREATE INDEX "platform_page_pricing_pills_parent_id_idx" ON "platform_page_pricing_pills" USING btree ("_parent_id");
  CREATE INDEX "platform_page_meta_meta_image_idx" ON "platform_page" USING btree ("meta_image_id");
  CREATE INDEX "support_page_channels_order_idx" ON "support_page_channels" USING btree ("_order");
  CREATE INDEX "support_page_channels_parent_id_idx" ON "support_page_channels" USING btree ("_parent_id");
  CREATE INDEX "support_page_kb_categories_order_idx" ON "support_page_kb_categories" USING btree ("_order");
  CREATE INDEX "support_page_kb_categories_parent_id_idx" ON "support_page_kb_categories" USING btree ("_parent_id");
  CREATE INDEX "support_page_faqs_order_idx" ON "support_page_faqs" USING btree ("_order");
  CREATE INDEX "support_page_faqs_parent_id_idx" ON "support_page_faqs" USING btree ("_parent_id");
  CREATE INDEX "support_page_meta_meta_image_idx" ON "support_page" USING btree ("meta_image_id");
  CREATE INDEX "contact_page_contact_options_order_idx" ON "contact_page_contact_options" USING btree ("_order");
  CREATE INDEX "contact_page_contact_options_parent_id_idx" ON "contact_page_contact_options" USING btree ("_parent_id");
  CREATE INDEX "contact_page_contact_info_blocks_order_idx" ON "contact_page_contact_info_blocks" USING btree ("_order");
  CREATE INDEX "contact_page_contact_info_blocks_parent_id_idx" ON "contact_page_contact_info_blocks" USING btree ("_parent_id");
  CREATE INDEX "contact_page_subject_options_order_idx" ON "contact_page_subject_options" USING btree ("_order");
  CREATE INDEX "contact_page_subject_options_parent_id_idx" ON "contact_page_subject_options" USING btree ("_parent_id");
  CREATE INDEX "contact_page_meta_meta_image_idx" ON "contact_page" USING btree ("meta_image_id");
  CREATE INDEX "news_page_meta_meta_image_idx" ON "news_page" USING btree ("meta_image_id");
  CREATE INDEX "legal_page_meta_meta_image_idx" ON "legal_page" USING btree ("meta_image_id");
  CREATE INDEX "resources_page_meta_meta_image_idx" ON "resources_page" USING btree ("meta_image_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Rolling back the baseline drops every table and all content. Refuse unless explicitly asked.
  if (process.env.PAYLOAD_ALLOW_BASELINE_DOWN !== 'true') {
    throw new Error(
      'Refusing to roll back the baseline migration: it drops the entire schema. ' +
        'Set PAYLOAD_ALLOW_BASELINE_DOWN=true only against a throwaway database.',
    )
  }

  await db.execute(sql`
   DROP TABLE "pages_hero_links" CASCADE;
  DROP TABLE "pages_blocks_cta_links" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_content_columns" CASCADE;
  DROP TABLE "pages_blocks_content" CASCADE;
  DROP TABLE "pages_blocks_media_block" CASCADE;
  DROP TABLE "pages_blocks_archive" CASCADE;
  DROP TABLE "pages_blocks_form_block" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_version_hero_links" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_links" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_content_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_content" CASCADE;
  DROP TABLE "_pages_v_blocks_media_block" CASCADE;
  DROP TABLE "_pages_v_blocks_archive" CASCADE;
  DROP TABLE "_pages_v_blocks_form_block" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts_populated_authors" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_version_populated_authors" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "categories_breadcrumbs" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "modules_card_features" CASCADE;
  DROP TABLE "modules_capabilities" CASCADE;
  DROP TABLE "modules_feature_blocks_features" CASCADE;
  DROP TABLE "modules_feature_blocks" CASCADE;
  DROP TABLE "modules_comparison_cards" CASCADE;
  DROP TABLE "modules_comparison_stats" CASCADE;
  DROP TABLE "modules_related_modules" CASCADE;
  DROP TABLE "modules" CASCADE;
  DROP TABLE "use_cases_pain_cards" CASCADE;
  DROP TABLE "use_cases_solutions_features" CASCADE;
  DROP TABLE "use_cases_solutions" CASCADE;
  DROP TABLE "use_cases_related_modules" CASCADE;
  DROP TABLE "use_cases" CASCADE;
  DROP TABLE "industries_built_for_tags" CASCADE;
  DROP TABLE "industries_stats" CASCADE;
  DROP TABLE "industries_use_case_cards" CASCADE;
  DROP TABLE "industries_workflow_steps" CASCADE;
  DROP TABLE "industries_stack_modules" CASCADE;
  DROP TABLE "industries" CASCADE;
  DROP TABLE "blog_categories" CASCADE;
  DROP TABLE "blog_posts_tags" CASCADE;
  DROP TABLE "blog_posts" CASCADE;
  DROP TABLE "blog_posts_rels" CASCADE;
  DROP TABLE "news_articles" CASCADE;
  DROP TABLE "legal_documents" CASCADE;
  DROP TABLE "ebooks_chapters" CASCADE;
  DROP TABLE "ebooks" CASCADE;
  DROP TABLE "case_studies_metrics" CASCADE;
  DROP TABLE "case_studies_sections_paragraphs" CASCADE;
  DROP TABLE "case_studies_sections" CASCADE;
  DROP TABLE "case_studies" CASCADE;
  DROP TABLE "webinars_speakers" CASCADE;
  DROP TABLE "webinars_learnings" CASCADE;
  DROP TABLE "webinars" CASCADE;
  DROP TABLE "whitepapers_key_findings" CASCADE;
  DROP TABLE "whitepapers_contents" CASCADE;
  DROP TABLE "whitepapers" CASCADE;
  DROP TABLE "templates_included" CASCADE;
  DROP TABLE "templates" CASCADE;
  DROP TABLE "success_stories_snapshot" CASCADE;
  DROP TABLE "success_stories_qa" CASCADE;
  DROP TABLE "success_stories" CASCADE;
  DROP TABLE "doc_sections" CASCADE;
  DROP TABLE "doc_pages" CASCADE;
  DROP TABLE "lead_submissions" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_country" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_state" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "search_categories" CASCADE;
  DROP TABLE "search" CASCADE;
  DROP TABLE "search_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_folders_folder_type" CASCADE;
  DROP TABLE "payload_folders" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_main_nav" CASCADE;
  DROP TABLE "header_use_cases_items" CASCADE;
  DROP TABLE "header_industries_items" CASCADE;
  DROP TABLE "header_learn_items" CASCADE;
  DROP TABLE "header_download_items" CASCADE;
  DROP TABLE "header_company_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_social_links" CASCADE;
  DROP TABLE "footer_bottom_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "home_page_hero_stats" CASCADE;
  DROP TABLE "home_page_trusted_by_logos" CASCADE;
  DROP TABLE "home_page_capabilities" CASCADE;
  DROP TABLE "home_page_feature_showcases_bullets" CASCADE;
  DROP TABLE "home_page_feature_showcases" CASCADE;
  DROP TABLE "home_page_stats" CASCADE;
  DROP TABLE "home_page_testimonials" CASCADE;
  DROP TABLE "home_page_integrations" CASCADE;
  DROP TABLE "home_page" CASCADE;
  DROP TABLE "pricing_page_plans_features" CASCADE;
  DROP TABLE "pricing_page_plans" CASCADE;
  DROP TABLE "pricing_page_comparison_categories_rows" CASCADE;
  DROP TABLE "pricing_page_comparison_categories" CASCADE;
  DROP TABLE "pricing_page_faqs" CASCADE;
  DROP TABLE "pricing_page" CASCADE;
  DROP TABLE "why_revnator_pain_points" CASCADE;
  DROP TABLE "why_revnator_without_tools" CASCADE;
  DROP TABLE "why_revnator_with_capabilities" CASCADE;
  DROP TABLE "why_revnator_value_props_bullets" CASCADE;
  DROP TABLE "why_revnator_value_props" CASCADE;
  DROP TABLE "why_revnator_faqs" CASCADE;
  DROP TABLE "why_revnator" CASCADE;
  DROP TABLE "about_page_mission_paragraphs" CASCADE;
  DROP TABLE "about_page_milestones" CASCADE;
  DROP TABLE "about_page_values" CASCADE;
  DROP TABLE "about_page" CASCADE;
  DROP TABLE "platform_page_connected_stats" CASCADE;
  DROP TABLE "platform_page_pricing_pills" CASCADE;
  DROP TABLE "platform_page" CASCADE;
  DROP TABLE "support_page_channels" CASCADE;
  DROP TABLE "support_page_kb_categories" CASCADE;
  DROP TABLE "support_page_faqs" CASCADE;
  DROP TABLE "support_page" CASCADE;
  DROP TABLE "contact_page_contact_options" CASCADE;
  DROP TABLE "contact_page_contact_info_blocks" CASCADE;
  DROP TABLE "contact_page_subject_options" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "news_page" CASCADE;
  DROP TABLE "legal_page" CASCADE;
  DROP TABLE "resources_page" CASCADE;
  DROP TYPE "public"."enum_pages_hero_links_link_type";
  DROP TYPE "public"."enum_pages_hero_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_cta_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_content_columns_size";
  DROP TYPE "public"."enum_pages_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_pages_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_archive_populate_by";
  DROP TYPE "public"."enum_pages_blocks_archive_relation_to";
  DROP TYPE "public"."enum_pages_hero_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_hero_links_link_type";
  DROP TYPE "public"."enum__pages_v_version_hero_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_cta_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_size";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_archive_populate_by";
  DROP TYPE "public"."enum__pages_v_blocks_archive_relation_to";
  DROP TYPE "public"."enum__pages_v_version_hero_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_modules_capabilities_icon";
  DROP TYPE "public"."enum_modules_icon";
  DROP TYPE "public"."enum_use_cases_pain_cards_icon";
  DROP TYPE "public"."enum_blog_posts_status";
  DROP TYPE "public"."enum_news_articles_status";
  DROP TYPE "public"."enum_news_articles_category";
  DROP TYPE "public"."enum_legal_documents_icon";
  DROP TYPE "public"."enum_ebooks_status";
  DROP TYPE "public"."enum_case_studies_status";
  DROP TYPE "public"."enum_webinars_status";
  DROP TYPE "public"."enum_whitepapers_status";
  DROP TYPE "public"."enum_templates_status";
  DROP TYPE "public"."enum_success_stories_status";
  DROP TYPE "public"."enum_doc_sections_icon";
  DROP TYPE "public"."enum_lead_submissions_form_type";
  DROP TYPE "public"."enum_lead_submissions_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_payload_folders_folder_type";
  DROP TYPE "public"."enum_header_main_nav_dropdown_type";
  DROP TYPE "public"."enum_header_company_items_icon";
  DROP TYPE "public"."enum_header_featured_case_study_icon";
  DROP TYPE "public"."enum_header_featured_resource_thumbnail_icon";
  DROP TYPE "public"."enum_footer_social_links_platform";
  DROP TYPE "public"."enum_home_page_hero_stats_type";
  DROP TYPE "public"."enum_home_page_capabilities_icon";
  DROP TYPE "public"."enum_why_revnator_value_props_icon";
  DROP TYPE "public"."enum_about_page_values_icon";
  DROP TYPE "public"."enum_support_page_channels_icon";
  DROP TYPE "public"."enum_support_page_kb_categories_icon";
  DROP TYPE "public"."enum_contact_page_contact_options_icon";
  DROP TYPE "public"."enum_contact_page_contact_info_blocks_icon";`)
}
