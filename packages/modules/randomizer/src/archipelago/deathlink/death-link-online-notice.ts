/* @layer core @kind logic */
import { noticeOf } from '../messages/notice-of';
import type { OnlineNotice } from '../messages/notice.type';
import { playerPart } from '../messages/player-part';
import type { DeathLinkNotice } from './death-link.type';
import { deathLinkLine } from './death-link-line';
import { deathLinkToastText } from './death-link-toast-text';

const deathLinkOnlineNotice = (notice: DeathLinkNotice): OnlineNotice => {
  const { name, text } = deathLinkToastText(notice);
  const line = deathLinkLine(notice);
  const parts = name ? [playerPart(name), { text }] : [{ text }];
  return noticeOf('deathLink', parts, undefined, line === null ? [] : [line]);
};

export { deathLinkOnlineNotice };
