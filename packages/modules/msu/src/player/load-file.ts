/* @layer core @kind logic */
import { decodeAudioFile } from './decode/decode-audio-file';
import { prepareLocated, prepareStream } from './stream';
import type { TrackAudio } from './stream';
import type { LoadFile, FileLoaderOptions } from './track-loader.type';

const createFileLoader = (options: FileLoaderOptions): LoadFile => {
  const { ctx, loadBytes, locateTrack, onError, streamOverBytes } = options;

  const openLocated = async (fileName: string): Promise<TrackAudio | null> => {
    if (streamOverBytes === null || !locateTrack) return null;
    const address = await locateTrack(fileName).catch(() => null);
    return address && prepareLocated({ ctx, fileName, address, overBytes: streamOverBytes });
  };

  const readAudio = async (fileName: string, bytes: Uint8Array): Promise<TrackAudio> => {
    const streamed = streamOverBytes === null
      ? null
      : await prepareStream({ ctx, fileName, bytes, overBytes: streamOverBytes });
    return streamed ?? decodeAudioFile(ctx, fileName, bytes);
  };

  return async (fileName) => {
    try {
      const located = await openLocated(fileName);
      if (located) return located;
      const bytes = await loadBytes(fileName);
      if (!bytes) { onError?.(`${fileName}: not found in the pack`); return null; }
      return await readAudio(fileName, bytes);
    } catch (err) {
      onError?.(`${fileName}: ${err instanceof Error ? err.message : String(err)}`);
      return null;
    }
  };
};

export { createFileLoader };
