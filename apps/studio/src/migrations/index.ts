import * as migration_20261128_051914_initial from './20261128_051914_initial'
import * as migration_20261128_070012_design_add from './20261128_070012_design_add'
import * as migration_20261128_070032_design_remove from './20261128_070032_design_remove'
import * as migration_20261128_071741_fix_project_status_enum from './20261128_071741_fix_project_status_enum'
import * as migration_20261128_072842_remove_ko_locale from './20261128_072842_remove_ko_locale'
import * as migration_20261128_074551_timeline_remove_page_size from './20261128_074551_timeline_remove_page_size'
import * as migration_20261128_083604_remove_unused_fields from './20261128_083604_remove_unused_fields'
import * as migration_20261128_090823_add_passkeys from './20261128_090823_add_passkeys'
import * as migration_20261128_123733_drag_order from './20261128_123733_drag_order'

export const migrations = [
  {
    up: migration_20261128_051914_initial.up,
    down: migration_20261128_051914_initial.down,
    name: '20261128_051914_initial',
  },
  {
    up: migration_20261128_070012_design_add.up,
    down: migration_20261128_070012_design_add.down,
    name: '20261128_070012_design_add',
  },
  {
    up: migration_20261128_070032_design_remove.up,
    down: migration_20261128_070032_design_remove.down,
    name: '20261128_070032_design_remove',
  },
  {
    up: migration_20261128_071741_fix_project_status_enum.up,
    down: migration_20261128_071741_fix_project_status_enum.down,
    name: '20261128_071741_fix_project_status_enum',
  },
  {
    up: migration_20261128_072842_remove_ko_locale.up,
    down: migration_20261128_072842_remove_ko_locale.down,
    name: '20261128_072842_remove_ko_locale',
  },
  {
    up: migration_20261128_074551_timeline_remove_page_size.up,
    down: migration_20261128_074551_timeline_remove_page_size.down,
    name: '20261128_074551_timeline_remove_page_size',
  },
  {
    up: migration_20261128_083604_remove_unused_fields.up,
    down: migration_20261128_083604_remove_unused_fields.down,
    name: '20261128_083604_remove_unused_fields',
  },
  {
    up: migration_20261128_090823_add_passkeys.up,
    down: migration_20261128_090823_add_passkeys.down,
    name: '20261128_090823_add_passkeys',
  },
  {
    up: migration_20261128_123733_drag_order.up,
    down: migration_20261128_123733_drag_order.down,
    name: '20261128_123733_drag_order',
  },
]
