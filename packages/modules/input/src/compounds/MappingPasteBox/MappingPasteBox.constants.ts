/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const HINT = msg('input:mapping.hint');

const STATUS_TEXT = {
  success: msg('input:mapping.added'),
  error: msg('input:mapping.invalid'),
} as const;

export { HINT, STATUS_TEXT };
