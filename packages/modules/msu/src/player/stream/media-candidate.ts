/* @layer core @kind logic */
import { MEDIA_TYPES } from './stream.constants';
import type { StreamCandidate } from './stream.type';

const mediaCandidate = (fileName: string, bytes: Uint8Array, sampleRate: number): StreamCandidate => {
  const extension = fileName.split('.').pop()?.toLowerCase() ?? '';
  return {
    decodedBytes: null,
    durationSeconds: null,
    loopSample: 0,
    sampleRate,
    toBlob: () => new Blob([bytes as Uint8Array<ArrayBuffer>], { type: MEDIA_TYPES[extension] ?? '' }),
  };
};

export { mediaCandidate };
