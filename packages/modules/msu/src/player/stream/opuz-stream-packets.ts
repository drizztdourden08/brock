/* @layer core @kind logic */
import type { OpusPacket } from '../decode/opus-packets';
import type { OpuzRange } from '../decode/parse-opuz';

const withoutPreroll = (range: OpuzRange): OpusPacket[] => {
  let skipped = 0;
  return range.packets.filter((packet) => {
    skipped += packet.samples;
    return skipped > range.drop;
  });
};

const opuzStreamPackets = (ranges: OpuzRange[]): OpusPacket[] =>
  ranges.flatMap((range, index) => (index === 0 ? range.packets : withoutPreroll(range)));

export { opuzStreamPackets };
