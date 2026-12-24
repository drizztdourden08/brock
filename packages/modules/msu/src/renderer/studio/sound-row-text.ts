/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { triggerSummary } from './sound-labels';
import type { SoundRowData } from './msu.type';

const soundRowText = (row: SoundRowData, t: I18n['t']): { name: string; under: string } => {
  const { label, triggers, sites } = row;
  const summary = triggerSummary(triggers, t);
  return {
    name: label ?? (summary.length > 0 ? summary : t('msu:sounds.unnamed')),
    under: label !== null ? summary : t('msu:sounds.callSites', { count: sites }),
  };
};

export { soundRowText };
