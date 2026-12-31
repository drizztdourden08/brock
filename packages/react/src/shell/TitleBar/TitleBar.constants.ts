/* @layer renderer-shell @kind constants */
import type { WindowTitleBarAction } from '@drizztdourden08/tessera/composites';
import { ABOUT_ENTRY, CREDITS_ENTRY, QUIT_ENTRY } from '../../app/BrockApp/BrockApp.constants';

const NO_ACTIONS: readonly WindowTitleBarAction[] = [];

const LAST_GROUP_KEYS: readonly string[] = [CREDITS_ENTRY.key, ABOUT_ENTRY.key, QUIT_ENTRY.key];

const LAST_GROUP_ID = 'menu-end';

const QUIT_KEY = QUIT_ENTRY.key;

export { LAST_GROUP_ID, LAST_GROUP_KEYS, NO_ACTIONS, QUIT_KEY };
