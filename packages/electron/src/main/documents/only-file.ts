/* @layer electron-main @kind logic */
import { pathKey } from './path-key';
import type { WatchFn } from './watch-folder.type';

const onlyFile = (watcher: WatchFn, file: string): WatchFn => (dir, recursive, onSignal, onError) =>
  watcher(dir, recursive, (signal, name) => {
    if (name !== null && pathKey(name) === pathKey(file)) onSignal(signal, file);
  }, onError);

export { onlyFile };
