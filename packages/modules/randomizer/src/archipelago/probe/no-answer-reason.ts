/* @layer core @kind logic */
import { msg, type Text } from '@drizztdourden08/brock-core/i18n';
import { PROBE_TIMEOUT_MS } from './probe.constants';

const noAnswerReason = (cause: 'timed-out' | 'closed', askedSlot: boolean): Text => {
  if (cause === 'closed') return msg(askedSlot ? 'randomizer:probe.slot-closed' : 'randomizer:probe.closed');
  const seconds = String(PROBE_TIMEOUT_MS / 1000);
  return askedSlot ? msg('randomizer:probe.slot-timed-out', { seconds }) : msg('randomizer:probe.timed-out', { seconds });
};

export { noAnswerReason };
