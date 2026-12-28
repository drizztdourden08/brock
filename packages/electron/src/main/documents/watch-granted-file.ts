/* @layer electron-main @kind logic */
import { stat } from 'fs/promises';
import { basename, dirname } from 'path';
import type { DocumentWatchListener } from '@drizztdourden08/brock-core/platform';
import { keepWatch } from './keep-watch';
import { onlyFile } from './only-file';
import { realPathOf } from './real-path-of';
import { MAX_WATCHES } from './watch-limits.constants';
import { watchFolder } from './watch-folder';
import type { GrantedFileWatch } from './watch-granted.type';

const watchGrantedFile = async ({ folders, registry, watcher, ms, resolve, exact }: GrantedFileWatch, path: string, listener: DocumentWatchListener): Promise<() => void> => {
  if (typeof listener !== 'function') throw new Error('A file watch needs a listener');
  const granted = await resolve(path);
  const target = await realPathOf(granted);
  if (target === null || !(await stat(target)).isFile()) throw new Error(`"${granted}" is not a file`);
  if (registry.size() >= MAX_WATCHES) throw new Error('Too many watches are open');
  const folderRoot = exact(path) ? null : folders.rootOf(target);
  const live = (): boolean => folderRoot === null || folders.holds(folderRoot);
  const stop = watchFolder({
    dir: dirname(target),
    recursive: false,
    ms,
    max: 1,
    watcher: onlyFile(watcher, basename(target)),
    check: async (changed) => {
      if (folderRoot === null) return true;
      const real = await folders.contain(changed);
      return real !== null && folders.rootOf(real) === folderRoot;
    },
    live,
    listener: ({ kind }) => listener({ kind: kind === 'remove' ? 'remove' : 'change', path: granted }),
  });
  return keepWatch({ registry, root: folderRoot ?? granted, live, stop, path: granted });
};

export { watchGrantedFile };
