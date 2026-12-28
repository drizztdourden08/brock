/* @layer core @kind types */
import type { TrackAudio } from './stream';

interface LoadedLayer {
  layerIndex: number;
  files: TrackAudio[];
  fileNames: string[];
}

type LoadBytes = (fileName: string) => Promise<Uint8Array | null>;

interface TrackAddress {
  url: string;
  byteLength: number;
}

type LocateTrack = (fileName: string) => Promise<TrackAddress | null>;

type LoadFile = (fileName: string) => Promise<TrackAudio | null>;

interface FileLoaderOptions {
  ctx: BaseAudioContext;
  loadBytes: LoadBytes;
  locateTrack?: LocateTrack;
  onError?: (message: string) => void;
  streamOverBytes: number | null;
}

interface TrackLoaderOptions {
  locateTrack?: LocateTrack;
  onError?: (message: string) => void;
  cacheBytes?: number;
  streamOverBytes?: number | null;
}

export type { LoadedLayer, LoadBytes, LocateTrack, TrackAddress, LoadFile, FileLoaderOptions, TrackLoaderOptions };
