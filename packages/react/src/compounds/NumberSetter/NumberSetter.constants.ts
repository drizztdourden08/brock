/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const NO_STEPS: readonly number[] = [];

const NUDGE_TEXT = { down: msg('brock-shell:number.down'), up: msg('brock-shell:number.up') } as const;

export { NO_STEPS, NUDGE_TEXT };
