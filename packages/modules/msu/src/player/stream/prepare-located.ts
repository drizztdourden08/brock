/* @layer core @kind logic */
import { decodedBytesOf } from './decoded-bytes-of';
import { prepareLocatedMsu1 } from './prepare-located-msu1';
import { probeDuration } from './probe-duration';
import { HIGHEST_COMPRESSION_RATIO, MEDIA_TYPES } from './stream.constants';
import type { LocatedRequest, StreamedAudio } from './stream.type';

const prepareLocated = async (request: LocatedRequest): Promise<StreamedAudio | null> => {
  const { ctx, fileName, address, overBytes } = request;
  const extension = fileName.split('.').pop()?.toLowerCase() ?? '';
  if (!('createMediaElementSource' in ctx)) return null;
  if (extension === 'pcm') return prepareLocatedMsu1(request);
  if (!(extension in MEDIA_TYPES)) return null;
  if (address.byteLength <= overBytes / HIGHEST_COMPRESSION_RATIO) return null;

  const durationSeconds = await probeDuration(address.url);
  if (durationSeconds === null || decodedBytesOf(ctx, durationSeconds) <= overBytes) return null;
  return { url: address.url, durationSeconds, loopSample: 0, sampleRate: ctx.sampleRate, byteLength: 0 };
};

export { prepareLocated };
