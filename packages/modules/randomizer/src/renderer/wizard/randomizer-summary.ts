/* @layer renderer-shell @kind logic */
import { msg, type Text } from '@drizztdourden08/brock-core/i18n';
import type { ProfileWizardValues } from '@drizztdourden08/brock-react';
import { useStreamerModeStore } from '../streamer/behavior/useStreamerModeStore';
import { SEED_HIDDEN_TEXT } from '../streamer/streamer-mode.constants';
import { formOf } from './form-of';

const randomizerSummary = (values: ProfileWizardValues): Text => {
  const { enabled, seed } = formOf(values);
  if (!enabled) return msg('randomizer:wizard.step.summaryOff');
  if (seed && useStreamerModeStore.getState().streamerMode) return SEED_HIDDEN_TEXT;
  return seed ? msg('randomizer:wizard.step.summarySeed', { seed }) : msg('randomizer:wizard.step.summaryRandom');
};

export { randomizerSummary };
