/* @layer core @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const STATUS_BY_CODE: Readonly<Record<number, string>> = { 0: 'unspecified', 10: 'no-priority', 20: 'avoid', 30: 'priority', 40: 'found' };

const HINT_STATUS = {
  found: msg('randomizer:notice.hint-status.found'),
  'not found': msg('randomizer:notice.hint-status.not-found'),
  unspecified: msg('randomizer:notice.hint-status.unspecified'),
  'no priority': msg('randomizer:notice.hint-status.no-priority'),
  'no-priority': msg('randomizer:notice.hint-status.no-priority'),
  avoid: msg('randomizer:notice.hint-status.avoid'),
  priority: msg('randomizer:notice.hint-status.priority'),
} as const;

const BRACKETS = /[()]/g;

export { BRACKETS, HINT_STATUS, STATUS_BY_CODE };
