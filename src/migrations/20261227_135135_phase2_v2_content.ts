import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_page_hero_actions_style" AS ENUM('primary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_variant" AS ENUM('cover', 'section');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_statement_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_statement_art" AS ENUM('twoIntelligences', 'revenueEquation', 'none');
  CREATE TYPE "public"."enum_pages_blocks_statement_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_cards_items_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_pages_blocks_cards_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_cards_style" AS ENUM('icon', 'numbered', 'timeline', 'plain', 'list', 'person');
  CREATE TYPE "public"."enum_pages_blocks_cards_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_pages_blocks_cards_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_point_rows_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_point_rows_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_how_it_works_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_how_it_works_display" AS ENUM('animated', 'numbered');
  CREATE TYPE "public"."enum_pages_blocks_how_it_works_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_flow_steps_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_pages_blocks_flow_steps_who" AS ENUM('buyer', 'automatic', 'team');
  CREATE TYPE "public"."enum_pages_blocks_flow_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_flow_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_architecture_sources_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_pages_blocks_architecture_layers_items_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_pages_blocks_architecture_bands_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_pages_blocks_architecture_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_architecture_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_capability_tiles_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_capability_tiles_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_module_cards_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_module_cards_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_team_cards_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_team_cards_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_comparison_table_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_comparison_table_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_roadmap_stages_status" AS ENUM('live', 'beta', 'next', 'planned');
  CREATE TYPE "public"."enum_pages_blocks_roadmap_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_roadmap_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_pricing_plans_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_pricing_plans_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_pricing_compare_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_pricing_compare_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_channels_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_collection_list_extra_cards_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_pages_blocks_collection_list_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_collection_list_source" AS ENUM('resources', 'blog', 'docs', 'useCases', 'news', 'legal');
  CREATE TYPE "public"."enum_pages_blocks_collection_list_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_faq_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum_pages_blocks_faq_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_pages_blocks_closing_actions_style" AS ENUM('primary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_closing_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_actions_style" AS ENUM('primary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_variant" AS ENUM('cover', 'section');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_statement_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_statement_art" AS ENUM('twoIntelligences', 'revenueEquation', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_statement_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_items_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_style" AS ENUM('icon', 'numbered', 'timeline', 'plain', 'list', 'person');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__pages_v_blocks_cards_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_point_rows_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_point_rows_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_how_it_works_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_how_it_works_display" AS ENUM('animated', 'numbered');
  CREATE TYPE "public"."enum__pages_v_blocks_how_it_works_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_flow_steps_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum__pages_v_blocks_flow_steps_who" AS ENUM('buyer', 'automatic', 'team');
  CREATE TYPE "public"."enum__pages_v_blocks_flow_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_flow_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_architecture_sources_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum__pages_v_blocks_architecture_layers_items_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum__pages_v_blocks_architecture_bands_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum__pages_v_blocks_architecture_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_architecture_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_capability_tiles_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_capability_tiles_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_module_cards_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_module_cards_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_team_cards_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_team_cards_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_comparison_table_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_comparison_table_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_roadmap_stages_status" AS ENUM('live', 'beta', 'next', 'planned');
  CREATE TYPE "public"."enum__pages_v_blocks_roadmap_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_roadmap_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_plans_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_plans_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_compare_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_compare_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_channels_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_collection_list_extra_cards_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum__pages_v_blocks_collection_list_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_collection_list_source" AS ENUM('resources', 'blog', 'docs', 'useCases', 'news', 'legal');
  CREATE TYPE "public"."enum__pages_v_blocks_collection_list_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_head_layout" AS ENUM('stacked', 'split');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum__pages_v_blocks_closing_actions_style" AS ENUM('primary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_closing_settings_background" AS ENUM('default', 'sunken');
  CREATE TYPE "public"."enum_capabilities_features_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_capabilities_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_capabilities_status" AS ENUM('live', 'beta');
  CREATE TYPE "public"."enum_modules_explainer_nodes" AS ENUM('social', 'forms', 'own-data', 'contacts', 'accounts', 'email', 'whatsapp', 'scheduling', 'pipeline', 'reports', 'intelligence', 'integration');
  CREATE TYPE "public"."enum_modules_design_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_solutions_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_use_cases_design_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_resources_type" AS ENUM('ebooks', 'whitepapers', 'templates', 'webinars', 'case-studies');
  CREATE TYPE "public"."enum_doc_sections_glyph" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_header_nav_items_groups_links_icon" AS ENUM('accelerate', 'accounts', 'agent', 'ai', 'ai-insight', 'api', 'arrow-right', 'arrow-up-right', 'automation', 'book-open', 'calendar', 'calendar-check', 'chart-columns', 'chart-funnel', 'chart-line', 'check', 'chevron-down', 'chevron-right', 'clock', 'close', 'component', 'contacts', 'database', 'deal', 'external', 'file-text', 'forecast', 'forms', 'globe', 'grid', 'kpi', 'layers', 'lead-score', 'leaderboard', 'lock', 'mail', 'map-pin', 'megaphone', 'menu', 'message', 'messages', 'minus', 'office', 'pause', 'phone', 'pipeline', 'play', 'plug', 'price-quote', 'puzzle', 'refresh', 'reports', 'rotate-ccw', 'search', 'sequences', 'shield-check', 'social', 'support', 'sync', 'target', 'tasks', 'team', 'trend-up', 'user', 'warning', 'webhook', 'workflow', 'workspace');
  CREATE TYPE "public"."enum_header_nav_items_groups_source" AS ENUM('manual', 'capabilities', 'solutions', 'useCases', 'resourceTypes');
  CREATE TYPE "public"."enum_footer_columns_source" AS ENUM('manual', 'capabilities', 'solutions', 'useCases', 'resourceTypes');
  CREATE TABLE "pages_blocks_page_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_pages_blocks_page_hero_actions_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_page_hero_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_page_hero_variant" DEFAULT 'section',
  	"eyebrow" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"note" varchar,
  	"show_art" boolean DEFAULT true,
  	"settings_background" "enum_pages_blocks_page_hero_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_statement_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"statement" varchar,
  	"text" varchar,
  	"art" "enum_pages_blocks_statement_art" DEFAULT 'twoIntelligences',
  	"settings_background" "enum_pages_blocks_statement_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cards_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_cards_items_icon",
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"tag" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"current" boolean
  );
  
  CREATE TABLE "pages_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_cards_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"style" "enum_pages_blocks_cards_style" DEFAULT 'icon',
  	"columns" "enum_pages_blocks_cards_columns" DEFAULT '3',
  	"settings_background" "enum_pages_blocks_cards_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_point_rows_rows_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_point_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_point_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_point_rows_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_point_rows_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_how_it_works_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_how_it_works" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_how_it_works_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"display" "enum_pages_blocks_how_it_works_display" DEFAULT 'animated',
  	"settings_background" "enum_pages_blocks_how_it_works_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_flow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum_pages_blocks_flow_steps_icon",
  	"who" "enum_pages_blocks_flow_steps_who" DEFAULT 'automatic',
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_flow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_flow_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_flow_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_architecture_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_architecture_sources_icon",
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_architecture_layers_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_architecture_layers_items_icon",
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_architecture_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "pages_blocks_architecture_bands" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_architecture_bands_icon",
  	"text" varchar,
  	"ai" boolean
  );
  
  CREATE TABLE "pages_blocks_architecture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_architecture_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"outcome_label" varchar DEFAULT 'Outcome',
  	"outcome" varchar,
  	"settings_background" "enum_pages_blocks_architecture_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_capability_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_capability_tiles_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_capability_tiles_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_module_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_module_cards_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_module_cards_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_team_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_team_cards_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_team_cards_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"area" varchar,
  	"before" varchar,
  	"after" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_comparison_table_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"before_label" varchar DEFAULT 'Separate tools',
  	"after_label" varchar DEFAULT 'Revnator',
  	"settings_background" "enum_pages_blocks_comparison_table_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_roadmap_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"stage" varchar,
  	"status" "enum_pages_blocks_roadmap_stages_status" DEFAULT 'next',
  	"title" varchar,
  	"text" varchar,
  	"current" boolean
  );
  
  CREATE TABLE "pages_blocks_roadmap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_roadmap_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_roadmap_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_plans_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_plans_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"monthly_price" numeric,
  	"featured" boolean,
  	"blurb" varchar,
  	"users" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_pricing_plans_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"annual_discount" numeric DEFAULT 20,
  	"note" varchar,
  	"settings_background" "enum_pages_blocks_pricing_plans_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_compare_plan_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_compare_groups_rows_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_compare_groups_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_compare_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_pricing_compare_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_pricing_compare_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_contact_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_contact_form_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"success_path" varchar DEFAULT '/contact/thanks',
  	"settings_background" "enum_pages_blocks_contact_form_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_collection_list_extra_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_collection_list_extra_cards_icon",
  	"label" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar DEFAULT 'Read more'
  );
  
  CREATE TABLE "pages_blocks_collection_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_collection_list_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"source" "enum_pages_blocks_collection_list_source" DEFAULT 'resources',
  	"limit" numeric DEFAULT 3,
  	"empty_text" varchar,
  	"settings_background" "enum_pages_blocks_collection_list_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum_pages_blocks_faq_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum_pages_blocks_faq_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_closing_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_pages_blocks_closing_actions_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_closing_offer" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Next step',
  	"title" varchar DEFAULT 'See Revnator with your own data',
  	"lead" varchar DEFAULT 'Three steps, at your pace. Nothing to install.',
  	"settings_background" "enum_pages_blocks_closing_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_page_hero_actions_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_page_hero_variant" DEFAULT 'section',
  	"eyebrow" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"note" varchar,
  	"show_art" boolean DEFAULT true,
  	"settings_background" "enum__pages_v_blocks_page_hero_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_statement_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"statement" varchar,
  	"text" varchar,
  	"art" "enum__pages_v_blocks_statement_art" DEFAULT 'twoIntelligences',
  	"settings_background" "enum__pages_v_blocks_statement_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cards_items_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_cards_items_icon",
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"tag" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"current" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_cards_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"style" "enum__pages_v_blocks_cards_style" DEFAULT 'icon',
  	"columns" "enum__pages_v_blocks_cards_columns" DEFAULT '3',
  	"settings_background" "enum__pages_v_blocks_cards_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_point_rows_rows_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_point_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_point_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_point_rows_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_point_rows_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_how_it_works_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_how_it_works" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_how_it_works_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"display" "enum__pages_v_blocks_how_it_works_display" DEFAULT 'animated',
  	"settings_background" "enum__pages_v_blocks_how_it_works_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_flow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon" "enum__pages_v_blocks_flow_steps_icon",
  	"who" "enum__pages_v_blocks_flow_steps_who" DEFAULT 'automatic',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_flow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_flow_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_flow_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_architecture_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_architecture_sources_icon",
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_architecture_layers_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_architecture_layers_items_icon",
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_architecture_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_architecture_bands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_architecture_bands_icon",
  	"text" varchar,
  	"ai" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_architecture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_architecture_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"outcome_label" varchar DEFAULT 'Outcome',
  	"outcome" varchar,
  	"settings_background" "enum__pages_v_blocks_architecture_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_capability_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_capability_tiles_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_capability_tiles_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_module_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_module_cards_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_module_cards_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_team_cards_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_team_cards_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"area" varchar,
  	"before" varchar,
  	"after" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_comparison_table_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"before_label" varchar DEFAULT 'Separate tools',
  	"after_label" varchar DEFAULT 'Revnator',
  	"settings_background" "enum__pages_v_blocks_comparison_table_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_roadmap_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"stage" varchar,
  	"status" "enum__pages_v_blocks_roadmap_stages_status" DEFAULT 'next',
  	"title" varchar,
  	"text" varchar,
  	"current" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_roadmap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_roadmap_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_roadmap_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_plans_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_plans_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"monthly_price" numeric,
  	"featured" boolean,
  	"blurb" varchar,
  	"users" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_pricing_plans_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"annual_discount" numeric DEFAULT 20,
  	"note" varchar,
  	"settings_background" "enum__pages_v_blocks_pricing_plans_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_compare_plan_names" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_compare_groups_rows_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_compare_groups_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_compare_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_pricing_compare_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_pricing_compare_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_contact_form_channels_icon",
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_contact_form_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"success_path" varchar DEFAULT '/contact/thanks',
  	"settings_background" "enum__pages_v_blocks_contact_form_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_collection_list_extra_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_collection_list_extra_cards_icon",
  	"label" varchar,
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"link_label" varchar DEFAULT 'Read more',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_collection_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_collection_list_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"source" "enum__pages_v_blocks_collection_list_source" DEFAULT 'resources',
  	"limit" numeric DEFAULT 3,
  	"empty_text" varchar,
  	"settings_background" "enum__pages_v_blocks_collection_list_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"head_eyebrow" varchar,
  	"head_title" varchar,
  	"head_lead" varchar,
  	"head_layout" "enum__pages_v_blocks_faq_head_layout" DEFAULT 'stacked',
  	"head_link_label" varchar,
  	"head_link_href" varchar,
  	"settings_background" "enum__pages_v_blocks_faq_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_closing_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_closing_actions_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_closing_offer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Next step',
  	"title" varchar DEFAULT 'See Revnator with your own data',
  	"lead" varchar DEFAULT 'Three steps, at your pace. Nothing to install.',
  	"settings_background" "enum__pages_v_blocks_closing_settings_background" DEFAULT 'default',
  	"settings_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "capabilities_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"icon" "enum_capabilities_features_icon",
  	"text" varchar NOT NULL,
  	"module_id" integer
  );
  
  CREATE TABLE "capabilities_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "capabilities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"icon" "enum_capabilities_icon" NOT NULL,
  	"summary" varchar NOT NULL,
  	"lead" varchar NOT NULL,
  	"status" "enum_capabilities_status" DEFAULT 'live',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"is_published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "capabilities_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"solutions_id" integer
  );
  
  CREATE TABLE "modules_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "modules_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "modules_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "modules_explainer_nodes" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_modules_explainer_nodes",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "modules_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"vs" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "modules_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "modules_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"doc_sections_id" integer
  );
  
  CREATE TABLE "solutions_brings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "solutions_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"before" varchar NOT NULL,
  	"after" varchar NOT NULL
  );
  
  CREATE TABLE "solutions_jobs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"capability_id" integer
  );
  
  CREATE TABLE "solutions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"icon" "enum_solutions_icon" NOT NULL,
  	"role" varchar NOT NULL,
  	"gets" varchar NOT NULL,
  	"lead" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"is_published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "use_cases_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "use_cases_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "use_cases_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "use_cases_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"modules_id" integer
  );
  
  CREATE TABLE "resources_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resources_inside" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "resources_findings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "resources_contents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "resources_hosts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar
  );
  
  CREATE TABLE "resources_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "resources_story_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "resources_story_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "resources" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"type" "enum_resources_type" NOT NULL,
  	"featured" boolean DEFAULT false,
  	"summary" varchar NOT NULL,
  	"intro" varchar,
  	"cover_id" integer,
  	"best_for" varchar,
  	"preview" varchar,
  	"customer_name" varchar,
  	"customer_industry" varchar,
  	"customer_size" varchar,
  	"customer_logo_id" integer,
  	"quote_text" varchar,
  	"quote_name" varchar,
  	"quote_role" varchar,
  	"download_url" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"slug" varchar NOT NULL,
  	"published_at" timestamp(3) with time zone,
  	"is_published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav_items_groups_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"icon" "enum_header_nav_items_groups_links_icon",
  	"text" varchar
  );
  
  CREATE TABLE "header_nav_items_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"source" "enum_header_nav_items_groups_source" DEFAULT 'manual'
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar,
  	"feature_eyebrow" varchar,
  	"feature_title" varchar,
  	"feature_href" varchar,
  	"overview_label" varchar,
  	"overview_href" varchar
  );
  
  ALTER TABLE "header_main_nav" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "header_use_cases_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "header_use_cases_items" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header_industries_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "header_industries_items" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header_learn_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "header_learn_items" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header_download_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "header_download_items" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header_company_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "header_company_items" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "header_company_items" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "featured_case_study_title" DROP NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "featured_case_study_href" DROP NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "featured_resource_title" DROP NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "featured_resource_href" DROP NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "login_href" SET DEFAULT 'https://app.revnator.com/login';
  ALTER TABLE "header" ALTER COLUMN "primary_cta_text" SET DEFAULT 'Book a demo';
  ALTER TABLE "header" ALTER COLUMN "primary_cta_href" SET DEFAULT '/contact?intent=demo';
  ALTER TABLE "footer" ALTER COLUMN "description" SET DEFAULT 'The revenue accelerator platform for lean teams';
  ALTER TABLE "footer" ALTER COLUMN "copyright_text" SET DEFAULT 'Revnator. All rights reserved.';
  ALTER TABLE "site_settings" ALTER COLUMN "tagline" SET DEFAULT 'The revenue accelerator platform for lean teams';
  ALTER TABLE "site_settings" ALTER COLUMN "default_meta_title" SET DEFAULT 'Revnator: the revenue accelerator platform for lean teams';
  ALTER TABLE "site_settings" ALTER COLUMN "default_meta_description" SET DEFAULT 'Revnator is the revenue operating system for lean teams: data, outreach, pipeline and reports on one platform, with intelligence across it. Now in early access.';
  ALTER TABLE "pages_rels" ADD COLUMN "capabilities_id" integer;
  ALTER TABLE "pages_rels" ADD COLUMN "modules_id" integer;
  ALTER TABLE "pages_rels" ADD COLUMN "solutions_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "capabilities_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "modules_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "solutions_id" integer;
  ALTER TABLE "modules" ADD COLUMN "capability_id" integer;
  ALTER TABLE "modules" ADD COLUMN "short_name" varchar;
  ALTER TABLE "modules" ADD COLUMN "design_icon" "enum_modules_design_icon";
  ALTER TABLE "modules" ADD COLUMN "page_title" varchar;
  ALTER TABLE "modules" ADD COLUMN "lead" varchar;
  ALTER TABLE "modules" ADD COLUMN "screenshot_id" integer;
  ALTER TABLE "modules" ADD COLUMN "screenshot_caption" varchar;
  ALTER TABLE "modules" ADD COLUMN "explainer_caption" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "design_icon" "enum_use_cases_design_icon";
  ALTER TABLE "use_cases" ADD COLUMN "short_name" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "page_title" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "lead" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "problems_title" varchar;
  ALTER TABLE "use_cases" ADD COLUMN "closing_title" varchar;
  ALTER TABLE "legal_documents" ADD COLUMN "order" numeric DEFAULT 0;
  ALTER TABLE "doc_sections" ADD COLUMN "summary" varchar;
  ALTER TABLE "doc_sections" ADD COLUMN "glyph" "enum_doc_sections_glyph";
  ALTER TABLE "doc_pages" ADD COLUMN "start_here" boolean DEFAULT false;
  ALTER TABLE "doc_pages" ADD COLUMN "summary" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "capabilities_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "solutions_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "resources_id" integer;
  ALTER TABLE "footer_columns" ADD COLUMN "source" "enum_footer_columns_source" DEFAULT 'manual';
  ALTER TABLE "footer" ADD COLUMN "contact_email" varchar DEFAULT 'sales@revnator.com';
  ALTER TABLE "pages_blocks_page_hero_actions" ADD CONSTRAINT "pages_blocks_page_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero_highlights" ADD CONSTRAINT "pages_blocks_page_hero_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement" ADD CONSTRAINT "pages_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards_items_points" ADD CONSTRAINT "pages_blocks_cards_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards_items" ADD CONSTRAINT "pages_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_point_rows_rows_points" ADD CONSTRAINT "pages_blocks_point_rows_rows_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_point_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_point_rows_rows" ADD CONSTRAINT "pages_blocks_point_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_point_rows_rows" ADD CONSTRAINT "pages_blocks_point_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_point_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_point_rows" ADD CONSTRAINT "pages_blocks_point_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_how_it_works_steps" ADD CONSTRAINT "pages_blocks_how_it_works_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_it_works"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_how_it_works" ADD CONSTRAINT "pages_blocks_how_it_works_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_flow_steps" ADD CONSTRAINT "pages_blocks_flow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_flow" ADD CONSTRAINT "pages_blocks_flow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture_sources" ADD CONSTRAINT "pages_blocks_architecture_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture_layers_items" ADD CONSTRAINT "pages_blocks_architecture_layers_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_architecture_layers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture_layers" ADD CONSTRAINT "pages_blocks_architecture_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture_bands" ADD CONSTRAINT "pages_blocks_architecture_bands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture" ADD CONSTRAINT "pages_blocks_architecture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_capability_tiles" ADD CONSTRAINT "pages_blocks_capability_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_module_cards" ADD CONSTRAINT "pages_blocks_module_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_cards" ADD CONSTRAINT "pages_blocks_team_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_comparison_table_rows" ADD CONSTRAINT "pages_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_comparison_table" ADD CONSTRAINT "pages_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_roadmap_stages" ADD CONSTRAINT "pages_blocks_roadmap_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_roadmap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_roadmap" ADD CONSTRAINT "pages_blocks_roadmap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans_plans_features" ADD CONSTRAINT "pages_blocks_pricing_plans_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_plans_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans_plans" ADD CONSTRAINT "pages_blocks_pricing_plans_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans" ADD CONSTRAINT "pages_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_compare_plan_names" ADD CONSTRAINT "pages_blocks_pricing_compare_plan_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_compare_groups_rows_values" ADD CONSTRAINT "pages_blocks_pricing_compare_groups_rows_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_compare_groups_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_compare_groups_rows" ADD CONSTRAINT "pages_blocks_pricing_compare_groups_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_compare_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_compare_groups" ADD CONSTRAINT "pages_blocks_pricing_compare_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_compare" ADD CONSTRAINT "pages_blocks_pricing_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form_steps" ADD CONSTRAINT "pages_blocks_contact_form_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form_channels" ADD CONSTRAINT "pages_blocks_contact_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_collection_list_extra_cards" ADD CONSTRAINT "pages_blocks_collection_list_extra_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_collection_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_collection_list" ADD CONSTRAINT "pages_blocks_collection_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_closing_actions" ADD CONSTRAINT "pages_blocks_closing_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_closing_offer" ADD CONSTRAINT "pages_blocks_closing_offer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_closing" ADD CONSTRAINT "pages_blocks_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero_actions" ADD CONSTRAINT "_pages_v_blocks_page_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero_highlights" ADD CONSTRAINT "_pages_v_blocks_page_hero_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement" ADD CONSTRAINT "_pages_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards_items_points" ADD CONSTRAINT "_pages_v_blocks_cards_items_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards_items" ADD CONSTRAINT "_pages_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cards" ADD CONSTRAINT "_pages_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_point_rows_rows_points" ADD CONSTRAINT "_pages_v_blocks_point_rows_rows_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_point_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_point_rows_rows" ADD CONSTRAINT "_pages_v_blocks_point_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_point_rows_rows" ADD CONSTRAINT "_pages_v_blocks_point_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_point_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_point_rows" ADD CONSTRAINT "_pages_v_blocks_point_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_how_it_works_steps" ADD CONSTRAINT "_pages_v_blocks_how_it_works_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_how_it_works"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_how_it_works" ADD CONSTRAINT "_pages_v_blocks_how_it_works_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_flow_steps" ADD CONSTRAINT "_pages_v_blocks_flow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_flow" ADD CONSTRAINT "_pages_v_blocks_flow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_architecture_sources" ADD CONSTRAINT "_pages_v_blocks_architecture_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_architecture_layers_items" ADD CONSTRAINT "_pages_v_blocks_architecture_layers_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_architecture_layers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_architecture_layers" ADD CONSTRAINT "_pages_v_blocks_architecture_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_architecture_bands" ADD CONSTRAINT "_pages_v_blocks_architecture_bands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_architecture" ADD CONSTRAINT "_pages_v_blocks_architecture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_capability_tiles" ADD CONSTRAINT "_pages_v_blocks_capability_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_module_cards" ADD CONSTRAINT "_pages_v_blocks_module_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_cards" ADD CONSTRAINT "_pages_v_blocks_team_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_comparison_table_rows" ADD CONSTRAINT "_pages_v_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_comparison_table" ADD CONSTRAINT "_pages_v_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_roadmap_stages" ADD CONSTRAINT "_pages_v_blocks_roadmap_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_roadmap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_roadmap" ADD CONSTRAINT "_pages_v_blocks_roadmap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans_plans_features" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_plans_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans_plans" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_compare_plan_names" ADD CONSTRAINT "_pages_v_blocks_pricing_compare_plan_names_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_compare_groups_rows_values" ADD CONSTRAINT "_pages_v_blocks_pricing_compare_groups_rows_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_compare_groups_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_compare_groups_rows" ADD CONSTRAINT "_pages_v_blocks_pricing_compare_groups_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_compare_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_compare_groups" ADD CONSTRAINT "_pages_v_blocks_pricing_compare_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_compare" ADD CONSTRAINT "_pages_v_blocks_pricing_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form_steps" ADD CONSTRAINT "_pages_v_blocks_contact_form_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form_channels" ADD CONSTRAINT "_pages_v_blocks_contact_form_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_collection_list_extra_cards" ADD CONSTRAINT "_pages_v_blocks_collection_list_extra_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_collection_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_collection_list" ADD CONSTRAINT "_pages_v_blocks_collection_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_closing_actions" ADD CONSTRAINT "_pages_v_blocks_closing_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_closing_offer" ADD CONSTRAINT "_pages_v_blocks_closing_offer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_closing" ADD CONSTRAINT "_pages_v_blocks_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities_features" ADD CONSTRAINT "capabilities_features_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "capabilities_features" ADD CONSTRAINT "capabilities_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities_outcomes" ADD CONSTRAINT "capabilities_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities" ADD CONSTRAINT "capabilities_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "capabilities_rels" ADD CONSTRAINT "capabilities_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities_rels" ADD CONSTRAINT "capabilities_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_highlights" ADD CONSTRAINT "modules_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_sections_points" ADD CONSTRAINT "modules_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_sections" ADD CONSTRAINT "modules_sections_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "modules_sections" ADD CONSTRAINT "modules_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_explainer_nodes" ADD CONSTRAINT "modules_explainer_nodes_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_compare" ADD CONSTRAINT "modules_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_facts" ADD CONSTRAINT "modules_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_rels" ADD CONSTRAINT "modules_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_rels" ADD CONSTRAINT "modules_rels_doc_sections_fk" FOREIGN KEY ("doc_sections_id") REFERENCES "public"."doc_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_brings" ADD CONSTRAINT "solutions_brings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_problems" ADD CONSTRAINT "solutions_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_jobs" ADD CONSTRAINT "solutions_jobs_capability_id_capabilities_id_fk" FOREIGN KEY ("capability_id") REFERENCES "public"."capabilities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solutions_jobs" ADD CONSTRAINT "solutions_jobs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions" ADD CONSTRAINT "solutions_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "use_cases_problems" ADD CONSTRAINT "use_cases_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases_sections_points" ADD CONSTRAINT "use_cases_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases_sections" ADD CONSTRAINT "use_cases_sections_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "use_cases_sections" ADD CONSTRAINT "use_cases_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases_rels" ADD CONSTRAINT "use_cases_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases_rels" ADD CONSTRAINT "use_cases_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_details" ADD CONSTRAINT "resources_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_inside" ADD CONSTRAINT "resources_inside_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_findings" ADD CONSTRAINT "resources_findings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_contents" ADD CONSTRAINT "resources_contents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_hosts" ADD CONSTRAINT "resources_hosts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_stats" ADD CONSTRAINT "resources_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_story_sections_points" ADD CONSTRAINT "resources_story_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources_story_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources_story_sections" ADD CONSTRAINT "resources_story_sections_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "resources_story_sections" ADD CONSTRAINT "resources_story_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resources" ADD CONSTRAINT "resources_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "resources" ADD CONSTRAINT "resources_customer_logo_id_media_id_fk" FOREIGN KEY ("customer_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "resources" ADD CONSTRAINT "resources_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav_items_groups_links" ADD CONSTRAINT "header_nav_items_groups_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_groups" ADD CONSTRAINT "header_nav_items_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_page_hero_actions_order_idx" ON "pages_blocks_page_hero_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_actions_parent_id_idx" ON "pages_blocks_page_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_highlights_order_idx" ON "pages_blocks_page_hero_highlights" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_highlights_parent_id_idx" ON "pages_blocks_page_hero_highlights" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_order_idx" ON "pages_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_parent_id_idx" ON "pages_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_path_idx" ON "pages_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_statement_order_idx" ON "pages_blocks_statement" USING btree ("_order");
  CREATE INDEX "pages_blocks_statement_parent_id_idx" ON "pages_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statement_path_idx" ON "pages_blocks_statement" USING btree ("_path");
  CREATE INDEX "pages_blocks_cards_items_points_order_idx" ON "pages_blocks_cards_items_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_items_points_parent_id_idx" ON "pages_blocks_cards_items_points" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_items_order_idx" ON "pages_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_items_parent_id_idx" ON "pages_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_order_idx" ON "pages_blocks_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_parent_id_idx" ON "pages_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_path_idx" ON "pages_blocks_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_point_rows_rows_points_order_idx" ON "pages_blocks_point_rows_rows_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_point_rows_rows_points_parent_id_idx" ON "pages_blocks_point_rows_rows_points" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_point_rows_rows_order_idx" ON "pages_blocks_point_rows_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_point_rows_rows_parent_id_idx" ON "pages_blocks_point_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_point_rows_rows_image_idx" ON "pages_blocks_point_rows_rows" USING btree ("image_id");
  CREATE INDEX "pages_blocks_point_rows_order_idx" ON "pages_blocks_point_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_point_rows_parent_id_idx" ON "pages_blocks_point_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_point_rows_path_idx" ON "pages_blocks_point_rows" USING btree ("_path");
  CREATE INDEX "pages_blocks_how_it_works_steps_order_idx" ON "pages_blocks_how_it_works_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_how_it_works_steps_parent_id_idx" ON "pages_blocks_how_it_works_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_how_it_works_order_idx" ON "pages_blocks_how_it_works" USING btree ("_order");
  CREATE INDEX "pages_blocks_how_it_works_parent_id_idx" ON "pages_blocks_how_it_works" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_how_it_works_path_idx" ON "pages_blocks_how_it_works" USING btree ("_path");
  CREATE INDEX "pages_blocks_flow_steps_order_idx" ON "pages_blocks_flow_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_flow_steps_parent_id_idx" ON "pages_blocks_flow_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_flow_order_idx" ON "pages_blocks_flow" USING btree ("_order");
  CREATE INDEX "pages_blocks_flow_parent_id_idx" ON "pages_blocks_flow" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_flow_path_idx" ON "pages_blocks_flow" USING btree ("_path");
  CREATE INDEX "pages_blocks_architecture_sources_order_idx" ON "pages_blocks_architecture_sources" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_sources_parent_id_idx" ON "pages_blocks_architecture_sources" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_layers_items_order_idx" ON "pages_blocks_architecture_layers_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_layers_items_parent_id_idx" ON "pages_blocks_architecture_layers_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_layers_order_idx" ON "pages_blocks_architecture_layers" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_layers_parent_id_idx" ON "pages_blocks_architecture_layers" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_bands_order_idx" ON "pages_blocks_architecture_bands" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_bands_parent_id_idx" ON "pages_blocks_architecture_bands" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_order_idx" ON "pages_blocks_architecture" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_parent_id_idx" ON "pages_blocks_architecture" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_path_idx" ON "pages_blocks_architecture" USING btree ("_path");
  CREATE INDEX "pages_blocks_capability_tiles_order_idx" ON "pages_blocks_capability_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_capability_tiles_parent_id_idx" ON "pages_blocks_capability_tiles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_capability_tiles_path_idx" ON "pages_blocks_capability_tiles" USING btree ("_path");
  CREATE INDEX "pages_blocks_module_cards_order_idx" ON "pages_blocks_module_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_module_cards_parent_id_idx" ON "pages_blocks_module_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_module_cards_path_idx" ON "pages_blocks_module_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_team_cards_order_idx" ON "pages_blocks_team_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_cards_parent_id_idx" ON "pages_blocks_team_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_cards_path_idx" ON "pages_blocks_team_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_comparison_table_rows_order_idx" ON "pages_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_comparison_table_rows_parent_id_idx" ON "pages_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_comparison_table_order_idx" ON "pages_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_comparison_table_parent_id_idx" ON "pages_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_comparison_table_path_idx" ON "pages_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "pages_blocks_roadmap_stages_order_idx" ON "pages_blocks_roadmap_stages" USING btree ("_order");
  CREATE INDEX "pages_blocks_roadmap_stages_parent_id_idx" ON "pages_blocks_roadmap_stages" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_roadmap_order_idx" ON "pages_blocks_roadmap" USING btree ("_order");
  CREATE INDEX "pages_blocks_roadmap_parent_id_idx" ON "pages_blocks_roadmap" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_roadmap_path_idx" ON "pages_blocks_roadmap" USING btree ("_path");
  CREATE INDEX "pages_blocks_pricing_plans_plans_features_order_idx" ON "pages_blocks_pricing_plans_plans_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_plans_plans_features_parent_id_idx" ON "pages_blocks_pricing_plans_plans_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_plans_plans_order_idx" ON "pages_blocks_pricing_plans_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_plans_plans_parent_id_idx" ON "pages_blocks_pricing_plans_plans" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_plans_order_idx" ON "pages_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_plans_parent_id_idx" ON "pages_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_plans_path_idx" ON "pages_blocks_pricing_plans" USING btree ("_path");
  CREATE INDEX "pages_blocks_pricing_compare_plan_names_order_idx" ON "pages_blocks_pricing_compare_plan_names" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_compare_plan_names_parent_id_idx" ON "pages_blocks_pricing_compare_plan_names" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_compare_groups_rows_values_order_idx" ON "pages_blocks_pricing_compare_groups_rows_values" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_compare_groups_rows_values_parent_id_idx" ON "pages_blocks_pricing_compare_groups_rows_values" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_compare_groups_rows_order_idx" ON "pages_blocks_pricing_compare_groups_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_compare_groups_rows_parent_id_idx" ON "pages_blocks_pricing_compare_groups_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_compare_groups_order_idx" ON "pages_blocks_pricing_compare_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_compare_groups_parent_id_idx" ON "pages_blocks_pricing_compare_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_compare_order_idx" ON "pages_blocks_pricing_compare" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_compare_parent_id_idx" ON "pages_blocks_pricing_compare" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_compare_path_idx" ON "pages_blocks_pricing_compare" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_steps_order_idx" ON "pages_blocks_contact_form_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_steps_parent_id_idx" ON "pages_blocks_contact_form_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_channels_order_idx" ON "pages_blocks_contact_form_channels" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_channels_parent_id_idx" ON "pages_blocks_contact_form_channels" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_collection_list_extra_cards_order_idx" ON "pages_blocks_collection_list_extra_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_collection_list_extra_cards_parent_id_idx" ON "pages_blocks_collection_list_extra_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_collection_list_order_idx" ON "pages_blocks_collection_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_collection_list_parent_id_idx" ON "pages_blocks_collection_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_collection_list_path_idx" ON "pages_blocks_collection_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_closing_actions_order_idx" ON "pages_blocks_closing_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_closing_actions_parent_id_idx" ON "pages_blocks_closing_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_closing_offer_order_idx" ON "pages_blocks_closing_offer" USING btree ("_order");
  CREATE INDEX "pages_blocks_closing_offer_parent_id_idx" ON "pages_blocks_closing_offer" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_closing_order_idx" ON "pages_blocks_closing" USING btree ("_order");
  CREATE INDEX "pages_blocks_closing_parent_id_idx" ON "pages_blocks_closing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_closing_path_idx" ON "pages_blocks_closing" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_hero_actions_order_idx" ON "_pages_v_blocks_page_hero_actions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_actions_parent_id_idx" ON "_pages_v_blocks_page_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_highlights_order_idx" ON "_pages_v_blocks_page_hero_highlights" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_highlights_parent_id_idx" ON "_pages_v_blocks_page_hero_highlights" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_order_idx" ON "_pages_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_parent_id_idx" ON "_pages_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_path_idx" ON "_pages_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_statement_order_idx" ON "_pages_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_statement_parent_id_idx" ON "_pages_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_statement_path_idx" ON "_pages_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cards_items_points_order_idx" ON "_pages_v_blocks_cards_items_points" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_items_points_parent_id_idx" ON "_pages_v_blocks_cards_items_points" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_items_order_idx" ON "_pages_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_items_parent_id_idx" ON "_pages_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_order_idx" ON "_pages_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_parent_id_idx" ON "_pages_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_path_idx" ON "_pages_v_blocks_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_point_rows_rows_points_order_idx" ON "_pages_v_blocks_point_rows_rows_points" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_point_rows_rows_points_parent_id_idx" ON "_pages_v_blocks_point_rows_rows_points" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_point_rows_rows_order_idx" ON "_pages_v_blocks_point_rows_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_point_rows_rows_parent_id_idx" ON "_pages_v_blocks_point_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_point_rows_rows_image_idx" ON "_pages_v_blocks_point_rows_rows" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_point_rows_order_idx" ON "_pages_v_blocks_point_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_point_rows_parent_id_idx" ON "_pages_v_blocks_point_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_point_rows_path_idx" ON "_pages_v_blocks_point_rows" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_how_it_works_steps_order_idx" ON "_pages_v_blocks_how_it_works_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_how_it_works_steps_parent_id_idx" ON "_pages_v_blocks_how_it_works_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_how_it_works_order_idx" ON "_pages_v_blocks_how_it_works" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_how_it_works_parent_id_idx" ON "_pages_v_blocks_how_it_works" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_how_it_works_path_idx" ON "_pages_v_blocks_how_it_works" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_flow_steps_order_idx" ON "_pages_v_blocks_flow_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_flow_steps_parent_id_idx" ON "_pages_v_blocks_flow_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_flow_order_idx" ON "_pages_v_blocks_flow" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_flow_parent_id_idx" ON "_pages_v_blocks_flow" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_flow_path_idx" ON "_pages_v_blocks_flow" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_architecture_sources_order_idx" ON "_pages_v_blocks_architecture_sources" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_architecture_sources_parent_id_idx" ON "_pages_v_blocks_architecture_sources" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_architecture_layers_items_order_idx" ON "_pages_v_blocks_architecture_layers_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_architecture_layers_items_parent_id_idx" ON "_pages_v_blocks_architecture_layers_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_architecture_layers_order_idx" ON "_pages_v_blocks_architecture_layers" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_architecture_layers_parent_id_idx" ON "_pages_v_blocks_architecture_layers" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_architecture_bands_order_idx" ON "_pages_v_blocks_architecture_bands" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_architecture_bands_parent_id_idx" ON "_pages_v_blocks_architecture_bands" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_architecture_order_idx" ON "_pages_v_blocks_architecture" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_architecture_parent_id_idx" ON "_pages_v_blocks_architecture" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_architecture_path_idx" ON "_pages_v_blocks_architecture" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_capability_tiles_order_idx" ON "_pages_v_blocks_capability_tiles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_capability_tiles_parent_id_idx" ON "_pages_v_blocks_capability_tiles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_capability_tiles_path_idx" ON "_pages_v_blocks_capability_tiles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_module_cards_order_idx" ON "_pages_v_blocks_module_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_module_cards_parent_id_idx" ON "_pages_v_blocks_module_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_module_cards_path_idx" ON "_pages_v_blocks_module_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_team_cards_order_idx" ON "_pages_v_blocks_team_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_cards_parent_id_idx" ON "_pages_v_blocks_team_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_cards_path_idx" ON "_pages_v_blocks_team_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_comparison_table_rows_order_idx" ON "_pages_v_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_comparison_table_rows_parent_id_idx" ON "_pages_v_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_comparison_table_order_idx" ON "_pages_v_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_comparison_table_parent_id_idx" ON "_pages_v_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_comparison_table_path_idx" ON "_pages_v_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_roadmap_stages_order_idx" ON "_pages_v_blocks_roadmap_stages" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_roadmap_stages_parent_id_idx" ON "_pages_v_blocks_roadmap_stages" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_roadmap_order_idx" ON "_pages_v_blocks_roadmap" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_roadmap_parent_id_idx" ON "_pages_v_blocks_roadmap" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_roadmap_path_idx" ON "_pages_v_blocks_roadmap" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pricing_plans_plans_features_order_idx" ON "_pages_v_blocks_pricing_plans_plans_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_plans_plans_features_parent_id_idx" ON "_pages_v_blocks_pricing_plans_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_plans_plans_order_idx" ON "_pages_v_blocks_pricing_plans_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_plans_plans_parent_id_idx" ON "_pages_v_blocks_pricing_plans_plans" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_plans_order_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_plans_parent_id_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_plans_path_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pricing_compare_plan_names_order_idx" ON "_pages_v_blocks_pricing_compare_plan_names" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_compare_plan_names_parent_id_idx" ON "_pages_v_blocks_pricing_compare_plan_names" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_compare_groups_rows_values_order_idx" ON "_pages_v_blocks_pricing_compare_groups_rows_values" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_compare_groups_rows_values_parent_id_idx" ON "_pages_v_blocks_pricing_compare_groups_rows_values" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_compare_groups_rows_order_idx" ON "_pages_v_blocks_pricing_compare_groups_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_compare_groups_rows_parent_id_idx" ON "_pages_v_blocks_pricing_compare_groups_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_compare_groups_order_idx" ON "_pages_v_blocks_pricing_compare_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_compare_groups_parent_id_idx" ON "_pages_v_blocks_pricing_compare_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_compare_order_idx" ON "_pages_v_blocks_pricing_compare" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_compare_parent_id_idx" ON "_pages_v_blocks_pricing_compare" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_compare_path_idx" ON "_pages_v_blocks_pricing_compare" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_steps_order_idx" ON "_pages_v_blocks_contact_form_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_steps_parent_id_idx" ON "_pages_v_blocks_contact_form_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_channels_order_idx" ON "_pages_v_blocks_contact_form_channels" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_channels_parent_id_idx" ON "_pages_v_blocks_contact_form_channels" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_order_idx" ON "_pages_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_parent_id_idx" ON "_pages_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_path_idx" ON "_pages_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_collection_list_extra_cards_order_idx" ON "_pages_v_blocks_collection_list_extra_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_collection_list_extra_cards_parent_id_idx" ON "_pages_v_blocks_collection_list_extra_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_collection_list_order_idx" ON "_pages_v_blocks_collection_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_collection_list_parent_id_idx" ON "_pages_v_blocks_collection_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_collection_list_path_idx" ON "_pages_v_blocks_collection_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_closing_actions_order_idx" ON "_pages_v_blocks_closing_actions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_closing_actions_parent_id_idx" ON "_pages_v_blocks_closing_actions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_closing_offer_order_idx" ON "_pages_v_blocks_closing_offer" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_closing_offer_parent_id_idx" ON "_pages_v_blocks_closing_offer" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_closing_order_idx" ON "_pages_v_blocks_closing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_closing_parent_id_idx" ON "_pages_v_blocks_closing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_closing_path_idx" ON "_pages_v_blocks_closing" USING btree ("_path");
  CREATE INDEX "capabilities_features_order_idx" ON "capabilities_features" USING btree ("_order");
  CREATE INDEX "capabilities_features_parent_id_idx" ON "capabilities_features" USING btree ("_parent_id");
  CREATE INDEX "capabilities_features_module_idx" ON "capabilities_features" USING btree ("module_id");
  CREATE INDEX "capabilities_outcomes_order_idx" ON "capabilities_outcomes" USING btree ("_order");
  CREATE INDEX "capabilities_outcomes_parent_id_idx" ON "capabilities_outcomes" USING btree ("_parent_id");
  CREATE INDEX "capabilities_meta_meta_image_idx" ON "capabilities" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "capabilities_slug_idx" ON "capabilities" USING btree ("slug");
  CREATE INDEX "capabilities_updated_at_idx" ON "capabilities" USING btree ("updated_at");
  CREATE INDEX "capabilities_created_at_idx" ON "capabilities" USING btree ("created_at");
  CREATE INDEX "capabilities_rels_order_idx" ON "capabilities_rels" USING btree ("order");
  CREATE INDEX "capabilities_rels_parent_idx" ON "capabilities_rels" USING btree ("parent_id");
  CREATE INDEX "capabilities_rels_path_idx" ON "capabilities_rels" USING btree ("path");
  CREATE INDEX "capabilities_rels_solutions_id_idx" ON "capabilities_rels" USING btree ("solutions_id");
  CREATE INDEX "modules_highlights_order_idx" ON "modules_highlights" USING btree ("_order");
  CREATE INDEX "modules_highlights_parent_id_idx" ON "modules_highlights" USING btree ("_parent_id");
  CREATE INDEX "modules_sections_points_order_idx" ON "modules_sections_points" USING btree ("_order");
  CREATE INDEX "modules_sections_points_parent_id_idx" ON "modules_sections_points" USING btree ("_parent_id");
  CREATE INDEX "modules_sections_order_idx" ON "modules_sections" USING btree ("_order");
  CREATE INDEX "modules_sections_parent_id_idx" ON "modules_sections" USING btree ("_parent_id");
  CREATE INDEX "modules_sections_image_idx" ON "modules_sections" USING btree ("image_id");
  CREATE INDEX "modules_explainer_nodes_order_idx" ON "modules_explainer_nodes" USING btree ("order");
  CREATE INDEX "modules_explainer_nodes_parent_idx" ON "modules_explainer_nodes" USING btree ("parent_id");
  CREATE INDEX "modules_compare_order_idx" ON "modules_compare" USING btree ("_order");
  CREATE INDEX "modules_compare_parent_id_idx" ON "modules_compare" USING btree ("_parent_id");
  CREATE INDEX "modules_facts_order_idx" ON "modules_facts" USING btree ("_order");
  CREATE INDEX "modules_facts_parent_id_idx" ON "modules_facts" USING btree ("_parent_id");
  CREATE INDEX "modules_rels_order_idx" ON "modules_rels" USING btree ("order");
  CREATE INDEX "modules_rels_parent_idx" ON "modules_rels" USING btree ("parent_id");
  CREATE INDEX "modules_rels_path_idx" ON "modules_rels" USING btree ("path");
  CREATE INDEX "modules_rels_doc_sections_id_idx" ON "modules_rels" USING btree ("doc_sections_id");
  CREATE INDEX "solutions_brings_order_idx" ON "solutions_brings" USING btree ("_order");
  CREATE INDEX "solutions_brings_parent_id_idx" ON "solutions_brings" USING btree ("_parent_id");
  CREATE INDEX "solutions_problems_order_idx" ON "solutions_problems" USING btree ("_order");
  CREATE INDEX "solutions_problems_parent_id_idx" ON "solutions_problems" USING btree ("_parent_id");
  CREATE INDEX "solutions_jobs_order_idx" ON "solutions_jobs" USING btree ("_order");
  CREATE INDEX "solutions_jobs_parent_id_idx" ON "solutions_jobs" USING btree ("_parent_id");
  CREATE INDEX "solutions_jobs_capability_idx" ON "solutions_jobs" USING btree ("capability_id");
  CREATE INDEX "solutions_meta_meta_image_idx" ON "solutions" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "solutions_slug_idx" ON "solutions" USING btree ("slug");
  CREATE INDEX "solutions_updated_at_idx" ON "solutions" USING btree ("updated_at");
  CREATE INDEX "solutions_created_at_idx" ON "solutions" USING btree ("created_at");
  CREATE INDEX "use_cases_problems_order_idx" ON "use_cases_problems" USING btree ("_order");
  CREATE INDEX "use_cases_problems_parent_id_idx" ON "use_cases_problems" USING btree ("_parent_id");
  CREATE INDEX "use_cases_sections_points_order_idx" ON "use_cases_sections_points" USING btree ("_order");
  CREATE INDEX "use_cases_sections_points_parent_id_idx" ON "use_cases_sections_points" USING btree ("_parent_id");
  CREATE INDEX "use_cases_sections_order_idx" ON "use_cases_sections" USING btree ("_order");
  CREATE INDEX "use_cases_sections_parent_id_idx" ON "use_cases_sections" USING btree ("_parent_id");
  CREATE INDEX "use_cases_sections_image_idx" ON "use_cases_sections" USING btree ("image_id");
  CREATE INDEX "use_cases_rels_order_idx" ON "use_cases_rels" USING btree ("order");
  CREATE INDEX "use_cases_rels_parent_idx" ON "use_cases_rels" USING btree ("parent_id");
  CREATE INDEX "use_cases_rels_path_idx" ON "use_cases_rels" USING btree ("path");
  CREATE INDEX "use_cases_rels_modules_id_idx" ON "use_cases_rels" USING btree ("modules_id");
  CREATE INDEX "resources_details_order_idx" ON "resources_details" USING btree ("_order");
  CREATE INDEX "resources_details_parent_id_idx" ON "resources_details" USING btree ("_parent_id");
  CREATE INDEX "resources_inside_order_idx" ON "resources_inside" USING btree ("_order");
  CREATE INDEX "resources_inside_parent_id_idx" ON "resources_inside" USING btree ("_parent_id");
  CREATE INDEX "resources_findings_order_idx" ON "resources_findings" USING btree ("_order");
  CREATE INDEX "resources_findings_parent_id_idx" ON "resources_findings" USING btree ("_parent_id");
  CREATE INDEX "resources_contents_order_idx" ON "resources_contents" USING btree ("_order");
  CREATE INDEX "resources_contents_parent_id_idx" ON "resources_contents" USING btree ("_parent_id");
  CREATE INDEX "resources_hosts_order_idx" ON "resources_hosts" USING btree ("_order");
  CREATE INDEX "resources_hosts_parent_id_idx" ON "resources_hosts" USING btree ("_parent_id");
  CREATE INDEX "resources_stats_order_idx" ON "resources_stats" USING btree ("_order");
  CREATE INDEX "resources_stats_parent_id_idx" ON "resources_stats" USING btree ("_parent_id");
  CREATE INDEX "resources_story_sections_points_order_idx" ON "resources_story_sections_points" USING btree ("_order");
  CREATE INDEX "resources_story_sections_points_parent_id_idx" ON "resources_story_sections_points" USING btree ("_parent_id");
  CREATE INDEX "resources_story_sections_order_idx" ON "resources_story_sections" USING btree ("_order");
  CREATE INDEX "resources_story_sections_parent_id_idx" ON "resources_story_sections" USING btree ("_parent_id");
  CREATE INDEX "resources_story_sections_image_idx" ON "resources_story_sections" USING btree ("image_id");
  CREATE INDEX "resources_type_idx" ON "resources" USING btree ("type");
  CREATE INDEX "resources_cover_idx" ON "resources" USING btree ("cover_id");
  CREATE INDEX "resources_customer_customer_logo_idx" ON "resources" USING btree ("customer_logo_id");
  CREATE INDEX "resources_meta_meta_image_idx" ON "resources" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "resources_slug_idx" ON "resources" USING btree ("slug");
  CREATE INDEX "resources_updated_at_idx" ON "resources" USING btree ("updated_at");
  CREATE INDEX "resources_created_at_idx" ON "resources" USING btree ("created_at");
  CREATE INDEX "header_nav_items_groups_links_order_idx" ON "header_nav_items_groups_links" USING btree ("_order");
  CREATE INDEX "header_nav_items_groups_links_parent_id_idx" ON "header_nav_items_groups_links" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_groups_order_idx" ON "header_nav_items_groups" USING btree ("_order");
  CREATE INDEX "header_nav_items_groups_parent_id_idx" ON "header_nav_items_groups" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_capabilities_fk" FOREIGN KEY ("capabilities_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_capabilities_fk" FOREIGN KEY ("capabilities_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules" ADD CONSTRAINT "modules_capability_id_capabilities_id_fk" FOREIGN KEY ("capability_id") REFERENCES "public"."capabilities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "modules" ADD CONSTRAINT "modules_screenshot_id_media_id_fk" FOREIGN KEY ("screenshot_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_capabilities_fk" FOREIGN KEY ("capabilities_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_resources_fk" FOREIGN KEY ("resources_id") REFERENCES "public"."resources"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_capabilities_id_idx" ON "pages_rels" USING btree ("capabilities_id");
  CREATE INDEX "pages_rels_modules_id_idx" ON "pages_rels" USING btree ("modules_id");
  CREATE INDEX "pages_rels_solutions_id_idx" ON "pages_rels" USING btree ("solutions_id");
  CREATE INDEX "_pages_v_rels_capabilities_id_idx" ON "_pages_v_rels" USING btree ("capabilities_id");
  CREATE INDEX "_pages_v_rels_modules_id_idx" ON "_pages_v_rels" USING btree ("modules_id");
  CREATE INDEX "_pages_v_rels_solutions_id_idx" ON "_pages_v_rels" USING btree ("solutions_id");
  CREATE INDEX "modules_capability_idx" ON "modules" USING btree ("capability_id");
  CREATE INDEX "modules_screenshot_idx" ON "modules" USING btree ("screenshot_id");
  CREATE INDEX "payload_locked_documents_rels_capabilities_id_idx" ON "payload_locked_documents_rels" USING btree ("capabilities_id");
  CREATE INDEX "payload_locked_documents_rels_solutions_id_idx" ON "payload_locked_documents_rels" USING btree ("solutions_id");
  CREATE INDEX "payload_locked_documents_rels_resources_id_idx" ON "payload_locked_documents_rels" USING btree ("resources_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_page_hero_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_page_hero_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cards_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_point_rows_rows_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_point_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_point_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_how_it_works_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_how_it_works" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_flow_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_flow" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_architecture_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_architecture_layers_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_architecture_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_architecture_bands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_architecture" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_capability_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_module_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_team_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_comparison_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_comparison_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_roadmap_stages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_roadmap" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_plans_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_plans_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_compare_plan_names" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_compare_groups_rows_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_compare_groups_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_compare_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pricing_compare" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_form_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_form_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_collection_list_extra_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_collection_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_closing_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_closing_offer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_closing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_page_hero_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_page_hero_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cards_items_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_point_rows_rows_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_point_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_point_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_how_it_works_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_how_it_works" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_flow_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_flow" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_architecture_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_architecture_layers_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_architecture_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_architecture_bands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_architecture" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_capability_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_module_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_team_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_comparison_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_comparison_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_roadmap_stages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_roadmap" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_plans_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_plans_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_compare_plan_names" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_compare_groups_rows_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_compare_groups_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_compare_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pricing_compare" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_form_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_form_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_collection_list_extra_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_collection_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_closing_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_closing_offer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_closing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "capabilities_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "capabilities_outcomes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "capabilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "capabilities_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "modules_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "modules_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "modules_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "modules_explainer_nodes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "modules_compare" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "modules_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "modules_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_brings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_problems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions_jobs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "solutions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "use_cases_problems" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "use_cases_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "use_cases_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "use_cases_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_inside" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_findings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_contents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_hosts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_story_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources_story_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_items_groups_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_items_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_items" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_page_hero_actions" CASCADE;
  DROP TABLE "pages_blocks_page_hero_highlights" CASCADE;
  DROP TABLE "pages_blocks_page_hero" CASCADE;
  DROP TABLE "pages_blocks_statement" CASCADE;
  DROP TABLE "pages_blocks_cards_items_points" CASCADE;
  DROP TABLE "pages_blocks_cards_items" CASCADE;
  DROP TABLE "pages_blocks_cards" CASCADE;
  DROP TABLE "pages_blocks_point_rows_rows_points" CASCADE;
  DROP TABLE "pages_blocks_point_rows_rows" CASCADE;
  DROP TABLE "pages_blocks_point_rows" CASCADE;
  DROP TABLE "pages_blocks_how_it_works_steps" CASCADE;
  DROP TABLE "pages_blocks_how_it_works" CASCADE;
  DROP TABLE "pages_blocks_flow_steps" CASCADE;
  DROP TABLE "pages_blocks_flow" CASCADE;
  DROP TABLE "pages_blocks_architecture_sources" CASCADE;
  DROP TABLE "pages_blocks_architecture_layers_items" CASCADE;
  DROP TABLE "pages_blocks_architecture_layers" CASCADE;
  DROP TABLE "pages_blocks_architecture_bands" CASCADE;
  DROP TABLE "pages_blocks_architecture" CASCADE;
  DROP TABLE "pages_blocks_capability_tiles" CASCADE;
  DROP TABLE "pages_blocks_module_cards" CASCADE;
  DROP TABLE "pages_blocks_team_cards" CASCADE;
  DROP TABLE "pages_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "pages_blocks_comparison_table" CASCADE;
  DROP TABLE "pages_blocks_roadmap_stages" CASCADE;
  DROP TABLE "pages_blocks_roadmap" CASCADE;
  DROP TABLE "pages_blocks_pricing_plans_plans_features" CASCADE;
  DROP TABLE "pages_blocks_pricing_plans_plans" CASCADE;
  DROP TABLE "pages_blocks_pricing_plans" CASCADE;
  DROP TABLE "pages_blocks_pricing_compare_plan_names" CASCADE;
  DROP TABLE "pages_blocks_pricing_compare_groups_rows_values" CASCADE;
  DROP TABLE "pages_blocks_pricing_compare_groups_rows" CASCADE;
  DROP TABLE "pages_blocks_pricing_compare_groups" CASCADE;
  DROP TABLE "pages_blocks_pricing_compare" CASCADE;
  DROP TABLE "pages_blocks_contact_form_steps" CASCADE;
  DROP TABLE "pages_blocks_contact_form_channels" CASCADE;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "pages_blocks_collection_list_extra_cards" CASCADE;
  DROP TABLE "pages_blocks_collection_list" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_closing_actions" CASCADE;
  DROP TABLE "pages_blocks_closing_offer" CASCADE;
  DROP TABLE "pages_blocks_closing" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero_actions" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero_highlights" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_statement" CASCADE;
  DROP TABLE "_pages_v_blocks_cards_items_points" CASCADE;
  DROP TABLE "_pages_v_blocks_cards_items" CASCADE;
  DROP TABLE "_pages_v_blocks_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_point_rows_rows_points" CASCADE;
  DROP TABLE "_pages_v_blocks_point_rows_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_point_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_how_it_works_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_how_it_works" CASCADE;
  DROP TABLE "_pages_v_blocks_flow_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_flow" CASCADE;
  DROP TABLE "_pages_v_blocks_architecture_sources" CASCADE;
  DROP TABLE "_pages_v_blocks_architecture_layers_items" CASCADE;
  DROP TABLE "_pages_v_blocks_architecture_layers" CASCADE;
  DROP TABLE "_pages_v_blocks_architecture_bands" CASCADE;
  DROP TABLE "_pages_v_blocks_architecture" CASCADE;
  DROP TABLE "_pages_v_blocks_capability_tiles" CASCADE;
  DROP TABLE "_pages_v_blocks_module_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_team_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_comparison_table" CASCADE;
  DROP TABLE "_pages_v_blocks_roadmap_stages" CASCADE;
  DROP TABLE "_pages_v_blocks_roadmap" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_plans_plans_features" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_plans_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_compare_plan_names" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_compare_groups_rows_values" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_compare_groups_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_compare_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_compare" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form_channels" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form" CASCADE;
  DROP TABLE "_pages_v_blocks_collection_list_extra_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_collection_list" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_closing_actions" CASCADE;
  DROP TABLE "_pages_v_blocks_closing_offer" CASCADE;
  DROP TABLE "_pages_v_blocks_closing" CASCADE;
  DROP TABLE "capabilities_features" CASCADE;
  DROP TABLE "capabilities_outcomes" CASCADE;
  DROP TABLE "capabilities" CASCADE;
  DROP TABLE "capabilities_rels" CASCADE;
  DROP TABLE "modules_highlights" CASCADE;
  DROP TABLE "modules_sections_points" CASCADE;
  DROP TABLE "modules_sections" CASCADE;
  DROP TABLE "modules_explainer_nodes" CASCADE;
  DROP TABLE "modules_compare" CASCADE;
  DROP TABLE "modules_facts" CASCADE;
  DROP TABLE "modules_rels" CASCADE;
  DROP TABLE "solutions_brings" CASCADE;
  DROP TABLE "solutions_problems" CASCADE;
  DROP TABLE "solutions_jobs" CASCADE;
  DROP TABLE "solutions" CASCADE;
  DROP TABLE "use_cases_problems" CASCADE;
  DROP TABLE "use_cases_sections_points" CASCADE;
  DROP TABLE "use_cases_sections" CASCADE;
  DROP TABLE "use_cases_rels" CASCADE;
  DROP TABLE "resources_details" CASCADE;
  DROP TABLE "resources_inside" CASCADE;
  DROP TABLE "resources_findings" CASCADE;
  DROP TABLE "resources_contents" CASCADE;
  DROP TABLE "resources_hosts" CASCADE;
  DROP TABLE "resources_stats" CASCADE;
  DROP TABLE "resources_story_sections_points" CASCADE;
  DROP TABLE "resources_story_sections" CASCADE;
  DROP TABLE "resources" CASCADE;
  DROP TABLE "header_nav_items_groups_links" CASCADE;
  DROP TABLE "header_nav_items_groups" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_capabilities_fk";
  
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_modules_fk";
  
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_solutions_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_capabilities_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_modules_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_solutions_fk";
  
  ALTER TABLE "modules" DROP CONSTRAINT "modules_capability_id_capabilities_id_fk";
  
  ALTER TABLE "modules" DROP CONSTRAINT "modules_screenshot_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_capabilities_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_solutions_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_resources_fk";
  
  DROP INDEX "pages_rels_capabilities_id_idx";
  DROP INDEX "pages_rels_modules_id_idx";
  DROP INDEX "pages_rels_solutions_id_idx";
  DROP INDEX "_pages_v_rels_capabilities_id_idx";
  DROP INDEX "_pages_v_rels_modules_id_idx";
  DROP INDEX "_pages_v_rels_solutions_id_idx";
  DROP INDEX "modules_capability_idx";
  DROP INDEX "modules_screenshot_idx";
  DROP INDEX "payload_locked_documents_rels_capabilities_id_idx";
  DROP INDEX "payload_locked_documents_rels_solutions_id_idx";
  DROP INDEX "payload_locked_documents_rels_resources_id_idx";
  ALTER TABLE "header_main_nav" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "header_use_cases_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "header_use_cases_items" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header_industries_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "header_industries_items" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header_learn_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "header_learn_items" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header_download_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "header_download_items" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header_company_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "header_company_items" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "header_company_items" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "login_href" SET DEFAULT '/login';
  ALTER TABLE "header" ALTER COLUMN "primary_cta_text" SET DEFAULT 'Start free trial';
  ALTER TABLE "header" ALTER COLUMN "primary_cta_href" SET DEFAULT '/get-started';
  ALTER TABLE "header" ALTER COLUMN "featured_case_study_title" SET NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "featured_case_study_href" SET NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "featured_resource_title" SET NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "featured_resource_href" SET NOT NULL;
  ALTER TABLE "footer" ALTER COLUMN "description" SET DEFAULT 'The all-in-one sales OS for lean B2B teams.';
  ALTER TABLE "footer" ALTER COLUMN "copyright_text" SET DEFAULT '© 2026 Revnator. All rights reserved.';
  ALTER TABLE "site_settings" ALTER COLUMN "tagline" SET DEFAULT 'B2B Sales OS';
  ALTER TABLE "site_settings" ALTER COLUMN "default_meta_title" SET DEFAULT 'Revnator — B2B Sales OS';
  ALTER TABLE "site_settings" ALTER COLUMN "default_meta_description" SET DEFAULT 'Revnator is the all-in-one B2B Sales OS that unifies your contacts, accounts, email, pipeline, and revenue operations.';
  ALTER TABLE "pages_rels" DROP COLUMN "capabilities_id";
  ALTER TABLE "pages_rels" DROP COLUMN "modules_id";
  ALTER TABLE "pages_rels" DROP COLUMN "solutions_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "capabilities_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "modules_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "solutions_id";
  ALTER TABLE "modules" DROP COLUMN "capability_id";
  ALTER TABLE "modules" DROP COLUMN "short_name";
  ALTER TABLE "modules" DROP COLUMN "design_icon";
  ALTER TABLE "modules" DROP COLUMN "page_title";
  ALTER TABLE "modules" DROP COLUMN "lead";
  ALTER TABLE "modules" DROP COLUMN "screenshot_id";
  ALTER TABLE "modules" DROP COLUMN "screenshot_caption";
  ALTER TABLE "modules" DROP COLUMN "explainer_caption";
  ALTER TABLE "use_cases" DROP COLUMN "design_icon";
  ALTER TABLE "use_cases" DROP COLUMN "short_name";
  ALTER TABLE "use_cases" DROP COLUMN "page_title";
  ALTER TABLE "use_cases" DROP COLUMN "lead";
  ALTER TABLE "use_cases" DROP COLUMN "problems_title";
  ALTER TABLE "use_cases" DROP COLUMN "closing_title";
  ALTER TABLE "legal_documents" DROP COLUMN "order";
  ALTER TABLE "doc_sections" DROP COLUMN "summary";
  ALTER TABLE "doc_sections" DROP COLUMN "glyph";
  ALTER TABLE "doc_pages" DROP COLUMN "start_here";
  ALTER TABLE "doc_pages" DROP COLUMN "summary";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "capabilities_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "solutions_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "resources_id";
  ALTER TABLE "footer_columns" DROP COLUMN "source";
  ALTER TABLE "footer" DROP COLUMN "contact_email";
  DROP TYPE "public"."enum_pages_blocks_page_hero_actions_style";
  DROP TYPE "public"."enum_pages_blocks_page_hero_variant";
  DROP TYPE "public"."enum_pages_blocks_page_hero_settings_background";
  DROP TYPE "public"."enum_pages_blocks_statement_head_layout";
  DROP TYPE "public"."enum_pages_blocks_statement_art";
  DROP TYPE "public"."enum_pages_blocks_statement_settings_background";
  DROP TYPE "public"."enum_pages_blocks_cards_items_icon";
  DROP TYPE "public"."enum_pages_blocks_cards_head_layout";
  DROP TYPE "public"."enum_pages_blocks_cards_style";
  DROP TYPE "public"."enum_pages_blocks_cards_columns";
  DROP TYPE "public"."enum_pages_blocks_cards_settings_background";
  DROP TYPE "public"."enum_pages_blocks_point_rows_head_layout";
  DROP TYPE "public"."enum_pages_blocks_point_rows_settings_background";
  DROP TYPE "public"."enum_pages_blocks_how_it_works_head_layout";
  DROP TYPE "public"."enum_pages_blocks_how_it_works_display";
  DROP TYPE "public"."enum_pages_blocks_how_it_works_settings_background";
  DROP TYPE "public"."enum_pages_blocks_flow_steps_icon";
  DROP TYPE "public"."enum_pages_blocks_flow_steps_who";
  DROP TYPE "public"."enum_pages_blocks_flow_head_layout";
  DROP TYPE "public"."enum_pages_blocks_flow_settings_background";
  DROP TYPE "public"."enum_pages_blocks_architecture_sources_icon";
  DROP TYPE "public"."enum_pages_blocks_architecture_layers_items_icon";
  DROP TYPE "public"."enum_pages_blocks_architecture_bands_icon";
  DROP TYPE "public"."enum_pages_blocks_architecture_head_layout";
  DROP TYPE "public"."enum_pages_blocks_architecture_settings_background";
  DROP TYPE "public"."enum_pages_blocks_capability_tiles_head_layout";
  DROP TYPE "public"."enum_pages_blocks_capability_tiles_settings_background";
  DROP TYPE "public"."enum_pages_blocks_module_cards_head_layout";
  DROP TYPE "public"."enum_pages_blocks_module_cards_settings_background";
  DROP TYPE "public"."enum_pages_blocks_team_cards_head_layout";
  DROP TYPE "public"."enum_pages_blocks_team_cards_settings_background";
  DROP TYPE "public"."enum_pages_blocks_comparison_table_head_layout";
  DROP TYPE "public"."enum_pages_blocks_comparison_table_settings_background";
  DROP TYPE "public"."enum_pages_blocks_roadmap_stages_status";
  DROP TYPE "public"."enum_pages_blocks_roadmap_head_layout";
  DROP TYPE "public"."enum_pages_blocks_roadmap_settings_background";
  DROP TYPE "public"."enum_pages_blocks_pricing_plans_head_layout";
  DROP TYPE "public"."enum_pages_blocks_pricing_plans_settings_background";
  DROP TYPE "public"."enum_pages_blocks_pricing_compare_head_layout";
  DROP TYPE "public"."enum_pages_blocks_pricing_compare_settings_background";
  DROP TYPE "public"."enum_pages_blocks_contact_form_channels_icon";
  DROP TYPE "public"."enum_pages_blocks_contact_form_head_layout";
  DROP TYPE "public"."enum_pages_blocks_contact_form_settings_background";
  DROP TYPE "public"."enum_pages_blocks_collection_list_extra_cards_icon";
  DROP TYPE "public"."enum_pages_blocks_collection_list_head_layout";
  DROP TYPE "public"."enum_pages_blocks_collection_list_source";
  DROP TYPE "public"."enum_pages_blocks_collection_list_settings_background";
  DROP TYPE "public"."enum_pages_blocks_faq_head_layout";
  DROP TYPE "public"."enum_pages_blocks_faq_settings_background";
  DROP TYPE "public"."enum_pages_blocks_closing_actions_style";
  DROP TYPE "public"."enum_pages_blocks_closing_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_actions_style";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_variant";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_statement_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_statement_art";
  DROP TYPE "public"."enum__pages_v_blocks_statement_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_cards_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_cards_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_cards_style";
  DROP TYPE "public"."enum__pages_v_blocks_cards_columns";
  DROP TYPE "public"."enum__pages_v_blocks_cards_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_point_rows_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_point_rows_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_how_it_works_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_how_it_works_display";
  DROP TYPE "public"."enum__pages_v_blocks_how_it_works_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_flow_steps_icon";
  DROP TYPE "public"."enum__pages_v_blocks_flow_steps_who";
  DROP TYPE "public"."enum__pages_v_blocks_flow_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_flow_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_architecture_sources_icon";
  DROP TYPE "public"."enum__pages_v_blocks_architecture_layers_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_architecture_bands_icon";
  DROP TYPE "public"."enum__pages_v_blocks_architecture_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_architecture_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_capability_tiles_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_capability_tiles_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_module_cards_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_module_cards_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_team_cards_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_team_cards_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_comparison_table_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_comparison_table_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_roadmap_stages_status";
  DROP TYPE "public"."enum__pages_v_blocks_roadmap_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_roadmap_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_plans_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_plans_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_compare_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_compare_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_channels_icon";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_collection_list_extra_cards_icon";
  DROP TYPE "public"."enum__pages_v_blocks_collection_list_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_collection_list_source";
  DROP TYPE "public"."enum__pages_v_blocks_collection_list_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_faq_head_layout";
  DROP TYPE "public"."enum__pages_v_blocks_faq_settings_background";
  DROP TYPE "public"."enum__pages_v_blocks_closing_actions_style";
  DROP TYPE "public"."enum__pages_v_blocks_closing_settings_background";
  DROP TYPE "public"."enum_capabilities_features_icon";
  DROP TYPE "public"."enum_capabilities_icon";
  DROP TYPE "public"."enum_capabilities_status";
  DROP TYPE "public"."enum_modules_explainer_nodes";
  DROP TYPE "public"."enum_modules_design_icon";
  DROP TYPE "public"."enum_solutions_icon";
  DROP TYPE "public"."enum_use_cases_design_icon";
  DROP TYPE "public"."enum_resources_type";
  DROP TYPE "public"."enum_doc_sections_glyph";
  DROP TYPE "public"."enum_header_nav_items_groups_links_icon";
  DROP TYPE "public"."enum_header_nav_items_groups_source";
  DROP TYPE "public"."enum_footer_columns_source";`)
}
