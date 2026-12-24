/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { knownMessages } from '../messages/known-messages';
import { PLAYER_TONES } from '../messages/notice-tones.constants';
import type { NoticeText } from '../messages/notice.type';
import type { DeathLinkNotice } from './death-link.type';
import { oneLine } from './one-line';
import { saysNothing } from './says-nothing';

const deathLinkLine = (notice: DeathLinkNotice): NoticeText | null => {
  if (notice.kind === 'sent') return { message: msg('randomizer:notice.death.sent') };
  const { kind, source: player } = notice;
  const cause = oneLine(notice.cause);
  const down = kind === 'dropped';
  const shared = { tones: PLAYER_TONES, nested: knownMessages({ player: notice.sourceText }) };
  if (saysNothing(cause, player)) {
    const key = down ? 'randomizer:notice.death.while-down' : 'randomizer:notice.death.took-you';
    return { message: msg(key, { player }), ...shared };
  }
  if (cause.startsWith(`${player} `)) {
    const rest = cause.slice(player.length);
    return down ? { message: msg('randomizer:notice.death.told-while-down', { player, cause: rest }), ...shared } : null;
  }
  const key = down ? 'randomizer:notice.death.cause-while-down' : 'randomizer:notice.death.cause';
  return { message: msg(key, { player, cause }), ...shared };
};

export { deathLinkLine };
