/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ApPrintJsonPacket } from '../protocol/server-packets.type';
import { noticeOfLine } from './notice-of-line';
import type { PrintSide } from './notice-of-print.type';
import { ITEM_PLAYERS_TONES, ITEM_PLAYER_TONES, ITEM_TONES } from './notice-tones.constants';
import type { OnlineNotice } from './notice.type';

const itemNotice = (packet: ApPrintJsonPacket, side: PrintSide): OnlineNotice | null => {
  const { item, receiving } = packet;
  if (item === undefined || typeof receiving !== 'number') return null;
  const { names, slot } = side;
  const name = names.itemName(item.item, receiving);
  const finder = names.playerName(item.player);
  const receiver = names.playerName(receiving);
  if (receiving === slot && item.player === slot) {
    return noticeOfLine('ownCheck', { message: msg('randomizer:notice.own-check', { item: name }), tones: ITEM_TONES });
  }
  if (receiving === slot) {
    const message = msg('randomizer:notice.item-received', { item: name, player: finder });
    return noticeOfLine('itemReceived', { message, tones: ITEM_PLAYER_TONES }, finder);
  }
  if (item.player === slot) {
    const message = msg('randomizer:notice.item-sent', { item: name, player: receiver });
    return noticeOfLine('itemSent', { message, tones: ITEM_PLAYER_TONES }, receiver);
  }
  if (receiving === item.player) {
    const message = msg('randomizer:notice.other-found', { player: finder, item: name });
    return noticeOfLine('otherCheck', { message, tones: ITEM_PLAYER_TONES });
  }
  const message = msg('randomizer:notice.other-sent', { player: finder, item: name, other: receiver });
  return noticeOfLine('otherCheck', { message, tones: ITEM_PLAYERS_TONES });
};

export { itemNotice };
