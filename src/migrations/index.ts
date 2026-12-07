import * as migration_20261207_074216_initial from './20261207_074216_initial';
import * as migration_20261207_140020_add_demo_detail_fields from './20261207_140020_add_demo_detail_fields';

export const migrations = [
  {
    up: migration_20261207_074216_initial.up,
    down: migration_20261207_074216_initial.down,
    name: '20261207_074216_initial',
  },
  {
    up: migration_20261207_140020_add_demo_detail_fields.up,
    down: migration_20261207_140020_add_demo_detail_fields.down,
    name: '20261207_140020_add_demo_detail_fields'
  },
];
