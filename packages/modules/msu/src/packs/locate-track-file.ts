/* @layer core @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { MsuGameConfig } from '../config';
import { packFile } from '../paths';
import type { TrackAddress } from '../player/track-loader';

const locateTrackFile = async (
  config: MsuGameConfig, files: FileStore, pack: string, fileName: string,
): Promise<TrackAddress | null> => {
  const path = packFile(config, pack, fileName);
  const [url, stat] = await Promise.all([files.urlOf?.(path) ?? null, files.stat(path)]);
  return url !== null && stat ? { url, byteLength: stat.bytes } : null;
};

export { locateTrackFile };
