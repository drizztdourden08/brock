/* @layer core @kind logic */
import { clientUuid } from '../handshake/client-uuid';
import { buildConnectPacket } from '../handshake/connect-packet';
import { versionOf } from '../handshake/version-of';
import { NO_ITEMS_HANDLING, TRACKER_TAGS } from '../network/tracker-link.constants';
import type { ApConnectPacket } from '../protocol/client-packets.type';
import type { ApRoomInfoPacket } from '../protocol/server-packets.type';
import type { ProbeSlot } from './probe.type';

const slotConnectPacket = (game: string, { slotName, password }: ProbeSlot, info: ApRoomInfoPacket): ApConnectPacket => ({
  ...buildConnectPacket({ game, slotName, password, uuid: `${clientUuid()}-check`, version: versionOf(info) }),
  items_handling: NO_ITEMS_HANDLING,
  tags: [...TRACKER_TAGS],
});

export { slotConnectPacket };
