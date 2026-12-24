/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ApPrintJsonPacket } from '../protocol/server-packets.type';
import { knownMessages } from './known-messages';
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
  const itemText = names.itemText(item.item, receiving);
  const finderText = names.playerText(item.player);
  const receiverText = names.playerText(receiving);
  if (receiving === slot && item.player === slot) {
    const message = msg('randomizer:notice.own-check', { item: name });
    return noticeOfLine('ownCheck', { message, tones: ITEM_TONES, nested: knownMessages({ item: itemText }) });
  }
  if (receiving === slot) {
    const message = msg('randomizer:notice.item-received', { item: name, player: finder });
    const nested = knownMessages({ item: itemText, player: finderText });
    return noticeOfLine('itemReceived', { message, tones: ITEM_PLAYER_TONES, nested }, finder);
  }
  if (item.player === slot) {
    const message = msg('randomizer:notice.item-sent', { item: name, player: receiver });
    const nested = knownMessages({ item: itemText, player: receiverText });
    return noticeOfLine('itemSent', { message, tones: ITEM_PLAYER_TONES, nested }, receiver);
  }
  if (receiving === item.player) {
    const message = msg('randomizer:notice.other-found', { player: finder, item: name });
    const nested = knownMessages({ item: itemText, player: finderText });
    return noticeOfLine('otherCheck', { message, tones: ITEM_PLAYER_TONES, nested });
  }
  const message = msg('randomizer:notice.other-sent', { player: finder, item: name, other: receiver });
  const nested = knownMessages({ item: itemText, player: finderText, other: receiverText });
  return noticeOfLine('otherCheck', { message, tones: ITEM_PLAYERS_TONES, nested });
};

export { itemNotice };
