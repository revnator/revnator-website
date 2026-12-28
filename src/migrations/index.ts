import * as migration_20261223_162035_baseline from './20261223_162035_baseline';
import * as migration_20261227_135135_phase2_v2_content from './20261227_135135_phase2_v2_content';
import * as migration_20261228_151107_header_footer_cms from './20261228_151107_header_footer_cms';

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
    name: '20261228_151107_header_footer_cms'
  },
];
