/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const STATUS_LABEL = { ready: msg('input:controller.ready'), unavailable: msg('input:controller.unavailable') } as const;

export { STATUS_LABEL };
