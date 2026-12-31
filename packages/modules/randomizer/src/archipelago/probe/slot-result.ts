/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { refusalMessages } from '../handshake/refusal-messages';
import { wireList } from '../network/wire-list';
import type { ApServerPacket } from '../protocol/server-packets.type';
import type { ProbeResult, ProbeSlot } from './probe.type';

const slotResult = (packet: ApServerPacket, room: ProbeResult, game: string, slot: ProbeSlot): ProbeResult | null => {
  if (packet.cmd === 'ConnectionRefused') {
    const [reason = msg('randomizer:notice.refused.plain')] = refusalMessages(wireList(packet.errors), slot.slotName, game);
    return { ok: false, refused: true, reason };
  }
  if (packet.cmd !== 'Connected') return null;
  const reading = slot.read(packet.slot_data);
  if (reading.kind === 'version') return { ok: false, refused: true, reason: reading.message };
  return reading.kind === 'malformed' ? { ok: false, refused: true, reason: msg('randomizer:probe.slot-data') } : room;
};

export { slotResult };
