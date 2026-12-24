/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { MsuStudioGame } from '../../game/msu-studio-game.type';
import { soundChannelLabel } from '../sound-labels';

const soundChannelPort = (game: MsuStudioGame<never, never>, channel: string, t: I18n['t']): string => {
  const port = game.channelPorts?.[channel];
  const label = soundChannelLabel(game, channel);
  return port === undefined ? label : t('msu:sounds.channelPort', { label, port });
};

export { soundChannelPort };
