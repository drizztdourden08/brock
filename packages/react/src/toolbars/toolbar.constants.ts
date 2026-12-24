/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ToolbarColumns, ToolbarSide } from '@drizztdourden08/tessera/composites';
import type { MenuItem } from '../menu/menu.type';
import type { ToolbarDef } from './toolbar.type';

const NO_TOOLBARS: readonly ToolbarDef[] = [];
const NO_HIDDEN_ITEMS: readonly string[] = [];
const TOOLBAR_KEY_PREFIX = 'toolbar-';
const TOOLBARS_MENU_KEY = 'toolbars';
const TOOLBARS_MENU_ICON = 'panel-top';
const RESET_TOOLBARS_KEY = 'toolbars-reset';
const RESET_TOOLBARS_ENTRY: Omit<MenuItem, 'onClick' | 'label'> = { key: RESET_TOOLBARS_KEY, icon: 'rotate-ccw', confirm: true };
const TOOLBAR_COMMANDS = { hide: 'toolbar.hide', labels: 'toolbar.labels', moveTo: 'toolbar.moveTo', item: 'toolbar.item', columns: 'toolbar.columns', focusMode: 'brock.focus_mode' } as const;
const TOOLBAR_GROUP = 'Toolbars';
const TOOLBAR_ZONE = 'brock.toolbar';
const TOOLBAR_ITEM_ZONE = 'brock.toolbar-item';
const TOOLBAR_ID_ATTRIBUTE = 'data-toolbar-id';
const TOOLBAR_SIDE_ORDER: readonly ToolbarSide[] = ['top', 'bottom', 'left', 'right'];
const TOOLBAR_SIDE_WORDS: Readonly<Record<ToolbarSide, Text>> = { top: msg('brock-shell:toolbar.side.top'), bottom: msg('brock-shell:toolbar.side.bottom'), left: msg('brock-shell:toolbar.side.left'), right: msg('brock-shell:toolbar.side.right') };
const TOOLBAR_TEXT = {
  toolbar: msg('brock-shell:toolbar.name'),
  labels: msg('brock-shell:toolbar.labels'),
  hide: msg('brock-shell:toolbar.hide'),
  moveTo: msg('brock-shell:toolbar.move-to'),
  noRoom: msg('brock-shell:toolbar.no-room'),
  focusMode: msg('brock-shell:toolbar.focus-mode'),
  items: msg('brock-shell:toolbar.items'),
  columns: msg('brock-shell:toolbar.columns'),
  showItem: msg('brock-shell:toolbar.show-item'),
  hideItem: msg('brock-shell:toolbar.hide-item'),
} as const;
const TOOLBAR_COLUMN_CHOICES: readonly { value: ToolbarColumns; label: Text }[] = [
  { value: 1, label: msg('brock-shell:toolbar.columns.count', { count: 1 }) },
  { value: 2, label: msg('brock-shell:toolbar.columns.count', { count: 2 }) },
  { value: 'auto', label: msg('brock-shell:toolbar.columns.auto') },
];
const TOOLBAR_DEFAULT_COLUMNS: ToolbarColumns = 1;

export {
  NO_HIDDEN_ITEMS, NO_TOOLBARS, RESET_TOOLBARS_ENTRY, TOOLBAR_COLUMN_CHOICES, TOOLBAR_COMMANDS, TOOLBAR_DEFAULT_COLUMNS, TOOLBAR_GROUP, TOOLBAR_ID_ATTRIBUTE, TOOLBAR_ITEM_ZONE, TOOLBAR_KEY_PREFIX, TOOLBAR_SIDE_ORDER, TOOLBAR_SIDE_WORDS, TOOLBAR_TEXT, TOOLBAR_ZONE, TOOLBARS_MENU_ICON, TOOLBARS_MENU_KEY,
};
