/* @layer core @kind logic */
import type { OnlineContext } from '../client/online-context.type';
import { refusalMessages } from '../handshake/refusal-messages';
import { wireList } from '../network/wire-list';
import { englishOfTexts } from '../../text/english-of-texts';
import type { PacketOf } from './packet-handlers.type';

const onRefused = (ctx: OnlineContext, packet: PacketOf<'ConnectionRefused'>): void => {
  const codes = wireList(packet.errors);
  const messages = refusalMessages(codes, ctx.connection().slotName, ctx.game);
  ctx.fail(messages, `[Online] Connection refused (${codes.join(', ') || 'no reason'}): ${englishOfTexts(messages)}`);
};

export { onRefused };
