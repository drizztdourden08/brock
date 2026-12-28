/* @layer electron-main @kind logic */
import type { KeptWatch } from './keep-watch.type';

const keepWatch = ({ registry, root, live, stop, path }: KeptWatch): (() => void) => {
  const remove = registry.add(root, stop);
  if (!live()) {
    remove();
    throw new Error(`"${path}" was revoked while the watch was starting`);
  }
  return remove;
};

export { keepWatch };
