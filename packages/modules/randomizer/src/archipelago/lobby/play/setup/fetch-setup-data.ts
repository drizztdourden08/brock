/* @layer core @kind logic */
import type { SetupData } from '@drizztdourden08/archipelia-lobby-protocol';
import { sha256Hex } from '../../crypto/sha256-hex';
import { downloadFile } from '../../files/download-file';
import type { PlayCtx } from '../session/play-context.type';
import type { FetchedSetupData } from './fetch-setup-data.type';

const bytesOf = (ctx: PlayCtx, sealed: SetupData): Promise<Uint8Array> =>
  ctx.setupFile?.sha256 === sealed.sha256
    ? Promise.resolve(ctx.setupFile.bytes)
    : downloadFile(ctx, sealed.fileId);

const fetchSetupData = async (ctx: PlayCtx, sealed: SetupData | undefined): Promise<FetchedSetupData> => {
  if (sealed === undefined) return { data: null, problem: null };
  try {
    const data = await bytesOf(ctx, sealed);
    const matches = data.length === sealed.size && await sha256Hex(data) === sealed.sha256;
    return matches ? { data, problem: null } : { data: null, problem: 'randomizer:lobby.failure.setup-mismatch' };
  } catch {
    return { data: null, problem: 'randomizer:lobby.failure.setup-unavailable' };
  }
};

export { fetchSetupData };
