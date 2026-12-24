/* @layer core @kind logic */
import type { ApJsonMessagePart } from '../protocol/protocol.type';
import type { ApPrintJsonPacket } from '../protocol/server-packets.type';
import { hintLine } from './hint-line';
import { itemPart } from './item-part';
import { noticeOf } from './notice-of';
import { TONE_OF_PART } from './notice-of-print.constants';
import type { PrintSide } from './notice-of-print.type';
import type { NoticePart, OnlineNotice } from './notice.type';
import { playerPart } from './player-part';
import type { NameTables } from '../data-package/name-tables.type';

const typedPart = (part: ApJsonMessagePart, names: NameTables, id: number): NoticePart | null => {
  switch (part.type) {
    case 'player_id':
      return playerPart(names.playerName(id));
    case 'item_id':
      return itemPart(names.itemName(id, part.player ?? 0));
    case 'location_id':
      return { text: names.locationName(id, part.player ?? 0) };
    case undefined:
    default:
      return null;
  }
};

const partOf = (part: ApJsonMessagePart, names: NameTables): NoticePart => {
  const text = part.text ?? '';
  const id = Number(text);
  const typed = Number.isFinite(id) && text !== '' ? typedPart(part, names, id) : null;
  if (typed !== null) return typed;
  const tone = TONE_OF_PART[part.type ?? ''];
  return tone === undefined ? { text } : { text, tone };
};

const hintNotice = (packet: ApPrintJsonPacket, side: PrintSide): OnlineNotice | null => {
  if (!Array.isArray(packet.data)) return null;
  const ours = packet.receiving === side.slot || packet.item?.player === side.slot;
  const line = hintLine(packet, side);
  return noticeOf(
    ours ? 'hintOwn' : 'hintOther',
    packet.data.map((part) => partOf(part, side.names)),
    undefined,
    line === null ? [] : [line],
  );
};

export { hintNotice };
