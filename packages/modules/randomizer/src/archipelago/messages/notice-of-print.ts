/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { englishText } from '../../text/english-text';
import { SERVER_NAME } from '../data-package/name-tables.constants';
import type { ApPrintJsonPacket } from '../protocol/server-packets.type';
import { hintNotice } from './hint-notice';
import { itemNotice } from './item-notice';
import { knownMessages } from './known-messages';
import { isNonGameClient } from './non-game-client';
import { noticeOf } from './notice-of';
import { noticeOfLine } from './notice-of-line';
import type { PrintSide, SlotContext } from './notice-of-print.type';
import { PLAYER_TONES } from './notice-tones.constants';
import type { OnlineNotice } from './notice.type';
import { playerPart } from './player-part';

const joinNotice = (ctx: SlotContext): OnlineNotice | null => {
  const { packet, side, from, own, who, nested } = ctx;
  if (own || isNonGameClient(packet)) return null;
  const game = side.names.gameOf(from);
  const message = game
    ? msg('randomizer:notice.joined-playing', { player: who.text, game })
    : msg('randomizer:notice.joined', { player: who.text });
  return noticeOfLine('join', { message, tones: PLAYER_TONES, nested });
};

const partNotice = (ctx: SlotContext): OnlineNotice | null =>
  ctx.own || isNonGameClient(ctx.packet)
    ? null
    : noticeOfLine('join', { message: msg('randomizer:notice.left', { player: ctx.who.text }), tones: PLAYER_TONES, nested: ctx.nested });

const chatNotice = (ctx: SlotContext): OnlineNotice | null =>
  ctx.own || !ctx.packet.message ? null : noticeOf('chat', [ctx.who, { text: `: ${ctx.packet.message}` }]);

const goalNotice = (ctx: SlotContext): OnlineNotice =>
  noticeOfLine('goal', ctx.own
    ? { message: msg('randomizer:notice.own-goal') }
    : { message: msg('randomizer:notice.goal', { player: ctx.who.text }), tones: PLAYER_TONES, nested: ctx.nested });

const releaseNotice = (ctx: SlotContext): OnlineNotice | null =>
  ctx.own
    ? null
    : noticeOfLine('release', { message: msg('randomizer:notice.released', { player: ctx.who.text }), tones: PLAYER_TONES, nested: ctx.nested });

const collectNotice = (ctx: SlotContext): OnlineNotice | null =>
  ctx.own
    ? null
    : noticeOfLine('release', { message: msg('randomizer:notice.collected', { player: ctx.who.text }), tones: PLAYER_TONES, nested: ctx.nested });

const slotNotice = (packet: ApPrintJsonPacket, side: PrintSide): OnlineNotice | null => {
  const { slot: from } = packet;
  if (typeof from !== 'number') return null;
  const own = from === side.slot;
  const who = playerPart(side.names.playerName(from));
  const nested = knownMessages({ player: side.names.playerText(from) });
  const ctx: SlotContext = { packet, side, from, own, who, nested };
  switch (packet.type) {
    case 'Goal':
      return goalNotice(ctx);
    case 'Release':
      return releaseNotice(ctx);
    case 'Collect':
      return collectNotice(ctx);
    case 'Join':
      return joinNotice(ctx);
    case 'Part':
      return partNotice(ctx);
    case 'Chat':
      return chatNotice(ctx);
    case undefined:
    default:
      return null;
  }
};

const isOtherTeam = (packet: ApPrintJsonPacket, side: PrintSide): boolean =>
  side.team !== null && typeof packet.team === 'number' && packet.team !== side.team;

const noticeOfPrint = (packet: ApPrintJsonPacket, side: PrintSide): OnlineNotice | null => {
  if (isOtherTeam(packet, side)) return null;
  switch (packet.type) {
    case 'ItemSend':
    case 'ItemCheat':
      return itemNotice(packet, side);
    case 'Hint':
      return hintNotice(packet, side);
    case 'ServerChat':
      return packet.message ? noticeOf('chat', [playerPart(englishText(SERVER_NAME)), { text: `: ${packet.message}` }]) : null;
    case undefined:
    default:
      return slotNotice(packet, side);
  }
};

export { noticeOfPrint };
