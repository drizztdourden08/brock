/* @layer core @kind logic */
import { DECODED_BYTES_PER_SAMPLE } from '../track-memory';
import { probeDuration } from './probe-duration';
import { DECODED_CHANNELS, HIGHEST_COMPRESSION_RATIO } from './stream.constants';
import { streamCandidate } from './stream-candidate';
import type { StreamCandidate, StreamedAudio, StreamRequest } from './stream.type';

const worthProbing = (candidate: StreamCandidate, request: StreamRequest): boolean => (candidate.decodedBytes === null
  ? request.bytes.byteLength > request.overBytes / HIGHEST_COMPRESSION_RATIO
  : candidate.decodedBytes > request.overBytes);

const prepareStream = async (request: StreamRequest): Promise<StreamedAudio | null> => {
  const { ctx, fileName, bytes, overBytes } = request;
  if (!('createMediaElementSource' in ctx)) return null;
  const candidate = streamCandidate(fileName, bytes, ctx.sampleRate);
  if (!worthProbing(candidate, request)) return null;

  const blob = candidate.toBlob();
  const url = URL.createObjectURL(blob);
  const probed = await probeDuration(url);
  const decodedBytes = candidate.decodedBytes
    ?? (probed ?? 0) * ctx.sampleRate * DECODED_CHANNELS * DECODED_BYTES_PER_SAMPLE;
  if (probed === null || decodedBytes <= overBytes) {
    URL.revokeObjectURL(url);
    return null;
  }
  const { loopSample, sampleRate } = candidate;
  return { url, durationSeconds: candidate.durationSeconds ?? probed, loopSample, sampleRate, byteLength: blob.size };
};

export { prepareStream };