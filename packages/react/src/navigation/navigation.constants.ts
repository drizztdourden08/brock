/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { NavigationSnapshot, ScreenParams } from './navigation.type';

const NO_PARAMS: ScreenParams = {};
const ROUTE_SEPARATOR = '/';
const EMPTY_NAVIGATION: NavigationSnapshot = { active: null, params: NO_PARAMS, history: {}, remembered: {}, parent: null, closed: null };
const HISTORY_LIMIT = 50;
const PARAM_PREFIX = ':';

const DISCARD_MESSAGE = msg('brock-shell:navigation.discard.message');

const UNSAVED_QUIT_MESSAGE = msg('brock-shell:navigation.unsaved-quit');

export { DISCARD_MESSAGE, EMPTY_NAVIGATION, HISTORY_LIMIT, NO_PARAMS, PARAM_PREFIX, ROUTE_SEPARATOR, UNSAVED_QUIT_MESSAGE };
