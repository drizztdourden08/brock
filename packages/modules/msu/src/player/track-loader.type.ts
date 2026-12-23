/* @layer core @kind types */
import type { TrackAudio } from './stream';

interface LoadedLayer {
  layerIndex: number;
  files: TrackAudio[];
  fileNames: string[];
}

type LoadBytes = (fileName: string) => Promise<Uint8Array | null>;

type LoadFile = (fileName: string) => Promise<TrackAudio | null>;

interface FileLoaderOptions {
  ctx: BaseAudioContext;
  loadBytes: LoadBytes;
  onError?: (message: string) => void;
  streamOverBytes: number | null;
}

interface TrackLoaderOptions {
  onError?: (message: string) => void;
  cacheBytes?: number;
  streamOverBytes?: number | null;
}

export type { LoadedLayer, LoadBytes, LoadFile, FileLoaderOptions, TrackLoaderOptions };
