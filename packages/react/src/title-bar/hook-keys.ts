/* @layer renderer-shell @kind logic */
import type { TitleBarActionHook } from '../modules/renderer-module.type';

const known = new WeakMap<TitleBarActionHook, string>();
let count = 0;

const hookKeys = {
  of: (hook: TitleBarActionHook): string => {
    const found = known.get(hook);
    if (found !== undefined) return found;
    count += 1;
    const key = `hook-${count}`;
    known.set(hook, key);
    return key;
  },
};

export { hookKeys };
