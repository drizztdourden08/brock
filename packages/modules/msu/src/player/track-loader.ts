/* @layer core @kind logic */
import type { MsuLayer } from '../types';
import { createByteCache } from './byte-cache';
import { createFileLoader } from './load-file';
import { loadLayers } from './load-layers';
import { memoryBytesOf, releaseAudio } from './stream';
import type { TrackAudio } from './stream';
import type { LoadBytes, LoadedLayer, TrackLoaderOptions } from './track-loader.type';
import { MUSIC_CACHE_BYTES } from './track-memory';

const filesOf = (layers: LoadedLayer[]): TrackAudio[] => layers.flatMap((layer) => layer.files);

const createTrackLoader = (ctx: BaseAudioContext, loadBytes: LoadBytes, options: TrackLoaderOptions = {}) => {
  const { locateTrack, onError, cacheBytes = MUSIC_CACHE_BYTES, streamOverBytes = null } = options;
  let playing: () => number[] = () => [];
  const loadFile = createFileLoader({ ctx, loadBytes, locateTrack, onError, streamOverBytes });
  let cleared = 0;
  const pending = new Map<number, Promise<LoadedLayer[]>>();
  const cache = createByteCache<number, LoadedLayer[]>({
    budgetBytes: cacheBytes,
    isPinned: (key) => playing().includes(key),
    onEvict: (layers) => { filesOf(layers).forEach(releaseAudio); },
  });

  const loadFresh = async (key: number, trackLayers: MsuLayer[]): Promise<LoadedLayer[]> => {
    const mine = cleared;
    const layers = await loadLayers(trackLayers, loadFile);
    if (mine !== cleared) {
      filesOf(layers).forEach(releaseAudio);
      return [];
    }
    cache.set(key, layers, filesOf(layers).reduce((sum, audio) => sum + memoryBytesOf(audio), 0));
    pending.delete(key);
    return layers;
  };

  const load = (key: number, trackLayers: MsuLayer[]): Promise<LoadedLayer[]> => {
    const cached = cache.get(key);
    if (cached) return Promise.resolve(cached);
    const running = pending.get(key) ?? loadFresh(key, trackLayers);
    pending.set(key, running);
    return running;
  };

  const protect = (keys: () => number[]): void => { playing = keys; };

  const clear = (): void => {
    cleared += 1;
    pending.clear();
    cache.clear();
  };

  return { load, protect, clear };
};

export { createTrackLoader };
export type { LoadedLayer, LoadBytes, LocateTrack, TrackAddress } from './track-loader.type';
