/* @layer core @kind test */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createFileLoader } from '../src/player/load-file';

const OVER_BYTES = 32 * 1024 * 1024;
const LONG_SECONDS = 564;
const ADDRESS = { url: 'https://localhost/_capacitor_file_/59.flac', byteLength: 52_000_000 };
const PCM_SECONDS = 100;
const PCM_ADDRESS = { url: 'https://localhost/_capacitor_file_/59.pcm', byteLength: 8 + PCM_SECONDS * 44_100 * 4 };

const stubAudio = (seconds: number | null): void => {
  class FakeAudio {
    duration = seconds ?? Number.NaN;
    onloadedmetadata: (() => void) | null = null;
    onerror: (() => void) | null = null;
    set src(_url: string) { queueMicrotask(() => { (seconds === null ? this.onerror : this.onloadedmetadata)?.(); }); }
    removeAttribute(): void { this.onerror = null; }
    load(): void { this.onloadedmetadata = null; }
  }
  vi.stubGlobal('Audio', FakeAudio);
};

const loaderWith = (address = ADDRESS) => {
  const createMediaElementSource = (_element: HTMLMediaElement): MediaElementAudioSourceNode => { throw new Error('not used here'); };
  const ctx = { sampleRate: 48_000, createMediaElementSource } as AudioContext;
  const loadBytes = vi.fn(() => Promise.resolve(null));
  const load = createFileLoader({ ctx, loadBytes, locateTrack: () => Promise.resolve(address), streamOverBytes: OVER_BYTES });
  return { load, loadBytes };
};

afterEach(() => { vi.unstubAllGlobals(); });

describe('a track with an address', { tags: ['critical'] }, () => {
  it('plays a long file from its address without reading it', async () => {
    stubAudio(LONG_SECONDS);
    const { load, loadBytes } = loaderWith();
    expect(await load('59.flac')).toMatchObject({ url: ADDRESS.url, durationSeconds: LONG_SECONDS });
    expect(loadBytes).not.toHaveBeenCalled();
  });

  it('reads the file when the address does not play', async () => {
    stubAudio(null);
    const { load, loadBytes } = loaderWith();
    await load('59.flac');
    expect(loadBytes).toHaveBeenCalledWith('59.flac');
  });

  it('plays a long MSU-1 file from its address as a WAV', async () => {
    const file = new Uint8Array(PCM_ADDRESS.byteLength);
    file.set([0x4d, 0x53, 0x55, 0x31, 7]);
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response(file))));
    const { load, loadBytes } = loaderWith(PCM_ADDRESS);
    expect(await load('track-59.pcm')).toMatchObject({
      durationSeconds: PCM_SECONDS, loopSample: 7, sampleRate: 44_100, byteLength: PCM_ADDRESS.byteLength - 8 + 44,
    });
    expect(loadBytes).not.toHaveBeenCalled();
  });

  it('reads an MSU-1 file when its address does not answer', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('refused'))));
    const { load, loadBytes } = loaderWith(PCM_ADDRESS);
    await load('track-59.pcm');
    expect(loadBytes).toHaveBeenCalledWith('track-59.pcm');
  });

  it('reads a format a media element cannot play', async () => {
    stubAudio(LONG_SECONDS);
    const { load, loadBytes } = loaderWith();
    await load('track-59.opuz');
    expect(loadBytes).toHaveBeenCalledWith('track-59.opuz');
  });
});
