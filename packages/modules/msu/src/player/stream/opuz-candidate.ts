/* @layer core @kind logic */
import { buildOggOpus } from '../decode/ogg-opus';
import { OPUZ_CHANNELS, OPUZ_SAMPLE_RATE, parseOpuz } from '../decode/parse-opuz';
import { DECODED_BYTES_PER_SAMPLE } from '../track-memory';
import { opuzStreamPackets } from './opuz-stream-packets';
import type { StreamCandidate } from './stream.type';

const opuzCandidate = (bytes: Uint8Array): StreamCandidate => {
  const { ranges, loopRange } = parseOpuz(bytes);
  const samples = ranges.reduce((sum, range) => sum + range.samples, 0);
  const loopSample = ranges.slice(0, loopRange ?? 0).reduce((sum, range) => sum + range.samples, 0);
  const toBlob = async (): Promise<Blob> => {
    const ogg = await buildOggOpus(opuzStreamPackets(ranges), { channels: OPUZ_CHANNELS, preSkip: ranges[0]?.drop ?? 0 });
    return new Blob([ogg as Uint8Array<ArrayBuffer>], { type: 'audio/ogg' });
  };
  return {
    decodedBytes: samples * OPUZ_CHANNELS * DECODED_BYTES_PER_SAMPLE,
    durationSeconds: samples / OPUZ_SAMPLE_RATE,
    loopSample,
    sampleRate: OPUZ_SAMPLE_RATE,
    toBlob,
  };
};

export { opuzCandidate };
