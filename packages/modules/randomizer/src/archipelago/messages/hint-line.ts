/* @layer core @kind logic */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';
import type { ApJsonMessagePart } from '../protocol/protocol.type';
import type { ApPrintJsonPacket } from '../protocol/server-packets.type';
import { BRACKETS, HINT_STATUS, STATUS_BY_CODE } from './hint-line.constants';
import { knownMessages } from './known-messages';
import type { PrintSide } from './notice-of-print.type';
import { ITEM_PLAYERS_TONES } from './notice-tones.constants';
import type { NoticeText } from './notice.type';

interface HintStatus {
  message: Message;
  written: string;
}

const statusOf = (part: ApJsonMessagePart | undefined): HintStatus | undefined => {
  if (part === undefined) return undefined;
  const statuses: Readonly<Record<string, Message>> = HINT_STATUS;
  const written = (part.text ?? '').replace(BRACKETS, '').trim();
  const message = statuses[written] ?? statuses[STATUS_BY_CODE[part.hint_status ?? -1] ?? ''];
  return message && { message, written };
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
    status: status.written,
  };
  const message = entrance
    ? msg('randomizer:notice.hint-entrance', { ...values, entrance })
    : msg('randomizer:notice.hint', values);
  const fallbacks = knownMessages({
    player: names.playerText(receiving),
    item: names.itemText(item.item, receiving),
    location: names.locationText(item.location, item.player),
    other: names.playerText(item.player),
  });
  return { message, tones: ITEM_PLAYERS_TONES, nested: { status: status.message, ...fallbacks } };
};

export { hintLine };
