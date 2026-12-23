/* @layer core @kind logic */
import { MSU1_BYTES_PER_FRAME, MSU1_HEADER_BYTES, MSU1_SAMPLE_RATE, msu1FrameCount } from '../../msu1-format';
import { DECODED_BYTES_PER_SAMPLE } from '../track-memory';
import { DECODED_CHANNELS } from './stream.constants';
import type { StreamCandidate } from './stream.type';
import { wavHeader } from './wav-header';

const msu1Candidate = (bytes: Uint8Array): StreamCandidate => {
  const frames = msu1FrameCount(bytes.byteLength);
  const loop = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(4, true);
  const dataBytes = frames * MSU1_BYTES_PER_FRAME;
  const pcm = bytes.subarray(MSU1_HEADER_BYTES, MSU1_HEADER_BYTES + dataBytes) as Uint8Array<ArrayBuffer>;
  return {
    decodedBytes: frames * DECODED_CHANNELS * DECODED_BYTES_PER_SAMPLE,
    durationSeconds: frames / MSU1_SAMPLE_RATE,
    loopSample: loop <= frames ? loop : 0,
    sampleRate: MSU1_SAMPLE_RATE,
    toBlob: () => new Blob([wavHeader(dataBytes), pcm], { type: 'audio/wav' }),
  };
};

export { msu1Candidate };
