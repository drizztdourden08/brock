/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { isZip, unzip } from '../../archive';
import { packDir } from '../../paths';
import type { ImportReport } from './import-job/import-job.type';
import { MSU_TRACK_PATTERN, NO_TRACKS_ERROR } from './msu-store.constants';
import type { MsuResult, MsuStoreEnv, MsuTrackEntry, MsuTrackSource, PackSource } from './msu-store.type';

const install = async (env: MsuStoreEnv, pack: string, source: PackSource, report: ImportReport): Promise<MsuResult> => {
  const { bytes, name } = source;
  const write = async (track: MsuTrackEntry, done: number, total: number): Promise<void> => {
    await env.files.writeBytes(`${packDir(env.game.config, pack)}/${track.name}`, track.bytes);
    report.count('copy', done, total);
  };
  const accept = (entry: string): boolean => MSU_TRACK_PATTERN.test(entry);
  let copied = 0;
  if (isZip(bytes)) {
    copied = await unzip(bytes, { accept, onEntry: write });
  } else if (accept(name)) {
    await write({ name, bytes }, 1, 1);
    copied = 1;
  }
  return copied === 0 ? { success: false, error: NO_TRACKS_ERROR } : { success: true, fileCount: copied };
};

const failureOf = (result: MsuResult): string | null => (result.success ? null : (result.error ?? null));

const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));

const installMsuTracks = async (env: MsuStoreEnv, pack: string, read: MsuTrackSource): Promise<MsuResult> => {
  try {
    return await env.runJob({
      kind: 'msu',
      title: msg('msu:job.import'),
      work: async (report) => {
        return install(env, pack, await read(report), report);
      },
      failureOf,
    });
  } catch (err) {
    return { success: false, error: errorMessage(err) };
  }
};

export { installMsuTracks };
