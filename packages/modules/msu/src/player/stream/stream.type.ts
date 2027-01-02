/* @layer core @kind types */
import type { DecodedAudio } from '../decode/decode-audio-file';

interface StreamedAudio {
  url: string;
  durationSeconds: number;
  loopSample: number;
  sampleRate: number;
  byteLength: number;
}

type TrackAudio = DecodedAudio | StreamedAudio;

interface StreamCandidate {
  decodedBytes: number | null;
  durationSeconds: number | null;
  loopSample: number;
  sampleRate: number;
  toBlob: () => Blob | Promise<Blob>;
}

interface LocatedRequest {
  ctx: BaseAudioContext;
  fileName: string;
  address: { url: string; byteLength: number };
  overBytes: number;
}

interface StreamRequest {
  ctx: BaseAudioContext;
  fileName: string;
  bytes: Uint8Array;
  overBytes: number;
}

export type { LocatedRequest, StreamCandidate, StreamedAudio, StreamRequest, TrackAudio };
