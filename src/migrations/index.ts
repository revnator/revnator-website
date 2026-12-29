import * as migration_20261223_162035_baseline from './20261223_162035_baseline';
import * as migration_20261227_135135_phase2_v2_content from './20261227_135135_phase2_v2_content';
import * as migration_20261228_151107_header_footer_cms from './20261228_151107_header_footer_cms';
import * as migration_20261228_152920_site_settings_text from './20261228_152920_site_settings_text';
import * as migration_20261228_153500_rename_ai_sdr_module from './20261228_153500_rename_ai_sdr_module';
import * as migration_20261228_154318_page_headings_text from './20261228_154318_page_headings_text';
import * as migration_20261228_155805_blog_docs_page_text from './20261228_155805_blog_docs_page_text';
import * as migration_20261228_161525_signup_confirmation_blocks from './20261228_161525_signup_confirmation_blocks';
import * as migration_20261228_212910_resource_type_text from './20261228_212910_resource_type_text';
import * as migration_20261228_213857_block_labels_text from './20261228_213857_block_labels_text';
import * as migration_20261228_221519_animation_text from './20261228_221519_animation_text';
import * as migration_20261228_230000_media_prefix from './20261228_230000_media_prefix';
import * as migration_20261229_000000_load_v2_content from './20261229_000000_load_v2_content';
import * as migration_20261229_120000_launch_content_cleanup from './20261229_120000_launch_content_cleanup';
import * as migration_20261229_130000_media_folders from './20261229_130000_media_folders';
import * as migration_20261229_145332_payload_3_97 from './20261229_145332_payload_3_97';

export const migrations = [
  {
    up: migration_20261223_162035_baseline.up,
    down: migration_20261223_162035_baseline.down,
    name: '20261223_162035_baseline',
  },
  {
    up: migration_20261227_135135_phase2_v2_content.up,
    down: migration_20261227_135135_phase2_v2_content.down,
    name: '20261227_135135_phase2_v2_content',
  },
  {
    up: migration_20261228_151107_header_footer_cms.up,
    down: migration_20261228_151107_header_footer_cms.down,
    name: '20261228_151107_header_footer_cms',
  },
  {
    up: migration_20261228_152920_site_settings_text.up,
    down: migration_20261228_152920_site_settings_text.down,
    name: '20261228_152920_site_settings_text',
  },
  {
    up: migration_20261228_153500_rename_ai_sdr_module.up,
    down: migration_20261228_153500_rename_ai_sdr_module.down,
    name: '20261228_153500_rename_ai_sdr_module',
  },
  {
    up: migration_20261228_154318_page_headings_text.up,
    down: migration_20261228_154318_page_headings_text.down,
    name: '20261228_154318_page_headings_text',
  },
  {
    up: migration_20261228_155805_blog_docs_page_text.up,
    down: migration_20261228_155805_blog_docs_page_text.down,
    name: '20261228_155805_blog_docs_page_text',
  },
  {
    up: migration_20261228_161525_signup_confirmation_blocks.up,
    down: migration_20261228_161525_signup_confirmation_blocks.down,
    name: '20261228_161525_signup_confirmation_blocks',
  },
  {
    up: migration_20261228_212910_resource_type_text.up,
    down: migration_20261228_212910_resource_type_text.down,
    name: '20261228_212910_resource_type_text',
  },
  {
    up: migration_20261228_213857_block_labels_text.up,
    down: migration_20261228_213857_block_labels_text.down,
    name: '20261228_213857_block_labels_text',
  },
  {
    up: migration_20261228_221519_animation_text.up,
    down: migration_20261228_221519_animation_text.down,
    name: '20261228_221519_animation_text',
  },
  {
    up: migration_20261228_230000_media_prefix.up,
    down: migration_20261228_230000_media_prefix.down,
    name: '20261228_230000_media_prefix',
  },
  {
    up: migration_20261229_000000_load_v2_content.up,
    down: migration_20261229_000000_load_v2_content.down,
    name: '20261229_000000_load_v2_content',
  },
  {
    up: migration_20261229_120000_launch_content_cleanup.up,
    down: migration_20261229_120000_launch_content_cleanup.down,
    name: '20261229_120000_launch_content_cleanup',
  },
  {
    up: migration_20261229_130000_media_folders.up,
    down: migration_20261229_130000_media_folders.down,
    name: '20261229_130000_media_folders',
  },
  {
    up: migration_20261229_145332_payload_3_97.up,
    down: migration_20261229_145332_payload_3_97.down,
    name: '20261229_145332_payload_3_97'
  },
];
