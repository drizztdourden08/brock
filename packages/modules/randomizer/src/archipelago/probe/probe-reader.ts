/* @layer core @kind logic */
import type { ApConnectPacket } from '../protocol/client-packets.type';
import type { ProbeReader } from './probe-reader.type';
import type { ProbeConfig, ProbeResult } from './probe.type';
import { roomInfoResult } from './room-info-result';
import { slotConnectPacket } from './slot-connect-packet';
import { slotResult } from './slot-result';

const createProbeReader = (url: string, config: ProbeConfig, send: (packet: ApConnectPacket) => void): ProbeReader => {
  let room: ProbeResult | null = null;
  return {
    get askedSlot() {
      return room !== null;
    },
    read(packet) {
      if (packet.cmd !== 'RoomInfo') {
        return room === null || config.slot === undefined ? null : slotResult(packet, room, config.game, config.slot);
      }
      const result = roomInfoResult(packet, url, config.game);
      if (!result.ok || config.slot === undefined) return result;
      room = result;
      send(slotConnectPacket(config.game, config.slot, packet));
      return null;
    },
  };
};

export { createProbeReader };
