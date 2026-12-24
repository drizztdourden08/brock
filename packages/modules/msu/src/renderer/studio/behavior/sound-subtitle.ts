/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { MsuGameConfig } from '../../../config';
import { isAdditiveChannel } from './sound-channel-kind';
import type { SubtitleCounts } from './sound-subtitle.type';

const soundPanelSubtitle = (config: MsuGameConfig<never>, counts: SubtitleCounts, t: I18n['t']): string => {
  const { total, raisedCount, reachableCount, hiddenCount, showUnreachable } = counts;
  if (isAdditiveChannel(config, counts.channel)) return t('msu:sounds.usedIds', { used: raisedCount, total });
  return showUnreachable
    ? t('msu:sounds.usedIds', { used: reachableCount, total })
    : t('msu:sounds.usedIdsHidden', { used: reachableCount, total, hidden: hiddenCount });
};

export { soundPanelSubtitle };
