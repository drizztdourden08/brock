/* @layer core @kind types */
interface TrackMemoryOptions {
  touch?: boolean;
  musicCacheBytes?: number;
  soundCacheBytes?: number;
  streamOverBytes?: number;
}

interface TrackMemory {
  musicCacheBytes: number;
  soundCacheBytes: number;
  streamOverBytes: number | null;
}

export type { TrackMemory, TrackMemoryOptions };
