/* @layer core @kind logic */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';
import type { ApJsonMessagePart } from '../protocol/protocol.type';
import type { ApPrintJsonPacket } from '../protocol/server-packets.type';
import { BRACKETS, HINT_STATUS, STATUS_BY_CODE } from './hint-line.constants';
import type { PrintSide } from './notice-of-print.type';
import { ITEM_PLAYERS_TONES } from './notice-tones.constants';
import type { NoticeText } from './notice.type';

const statusOf = (part: ApJsonMessagePart | undefined): Message | undefined => {
  if (part === undefined) return undefined;
  const statuses: Readonly<Record<string, Message>> = HINT_STATUS;
  const written = (part.text ?? '').replace(BRACKETS, '').trim();
  return statuses[written] ?? statuses[STATUS_BY_CODE[part.hint_status ?? -1] ?? ''];
};

const hintLine = (packet: ApPrintJsonPacket, side: PrintSide): NoticeText | null => {
  const { item, receiving, data } = packet;
  const status = statusOf(data.find((part) => part.type === 'hint_status'));
  if (item === undefined || typeof receiving !== 'number' || status === undefined) return null;
  const { names } = side;
  const entrance = data.find((part) => part.type === 'entrance_name')?.text;
  const values = {
    player: names.playerName(receiving),
    item: names.itemName(item.item, receiving),
    location: names.locationName(item.location, item.player),
    other: names.playerName(item.player),
  };
  const message = entrance
    ? msg('randomizer:notice.hint-entrance', { ...values, entrance })
    : msg('randomizer:notice.hint', values);
  return { message, tones: ITEM_PLAYERS_TONES, nested: { status } };
};

export { hintLine };
