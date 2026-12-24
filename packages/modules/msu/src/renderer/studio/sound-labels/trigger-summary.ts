/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { listSummary } from './list-summary';

const triggerSummary = (triggers: string[], t: I18n['t']): string => listSummary(triggers, t);

export { triggerSummary };
