import * as migration_20261223_162035_baseline from './20261223_162035_baseline';

export const migrations = [
  {
    up: migration_20261223_162035_baseline.up,
    down: migration_20261223_162035_baseline.down,
    name: '20261223_162035_baseline'
  },
];
