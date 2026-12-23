/* @layer core @kind logic */
import { isTouchHost } from './is-touch-host';
import {
  MUSIC_CACHE_BYTES, SOUND_CACHE_BYTES, TOUCH_MUSIC_CACHE_BYTES, TOUCH_SOUND_CACHE_BYTES, TOUCH_STREAM_OVER_BYTES,
} from './track-memory.constants';
import type { TrackMemory, TrackMemoryOptions } from './track-memory.type';

const defaultsFor = (touch: boolean): TrackMemory => (touch
  ? { musicCacheBytes: TOUCH_MUSIC_CACHE_BYTES, soundCacheBytes: TOUCH_SOUND_CACHE_BYTES, streamOverBytes: TOUCH_STREAM_OVER_BYTES }
  : { musicCacheBytes: MUSIC_CACHE_BYTES, soundCacheBytes: SOUND_CACHE_BYTES, streamOverBytes: null });

const resolveTrackMemory = (options: TrackMemoryOptions = {}): TrackMemory => {
  const touch = options.touch ?? isTouchHost();
  const defaults = defaultsFor(touch);
  return {
    musicCacheBytes: options.musicCacheBytes ?? defaults.musicCacheBytes,
    soundCacheBytes: options.soundCacheBytes ?? defaults.soundCacheBytes,
    streamOverBytes: touch ? options.streamOverBytes ?? defaults.streamOverBytes : null,
  };
};

export { resolveTrackMemory };
