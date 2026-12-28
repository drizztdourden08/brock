/* @layer electron-main @kind logic */
import type { WebContents } from 'electron';
import { dropWhenGone } from '../ipc/drop-when-gone';
import { MAX_WATCH_ID } from './watch-limits.constants';
import type { WatchSessions, WatchStart } from './watch-sessions.type';

const createWatchSessions = (): WatchSessions => {
  const sessions = new WeakMap<WebContents, Map<string, () => void>>();
  const hooked = new WeakSet();

  const stopAll = (sender: WebContents): void => {
    const owned = sessions.get(sender);
    sessions.delete(sender);
    for (const stop of owned?.values() ?? []) stop();
  };

  const hook = (sender: WebContents): void => {
    if (hooked.has(sender)) return;
    hooked.add(sender);
    dropWhenGone(sender, () => stopAll(sender));
  };

  const ownedBy = (sender: WebContents): Map<string, () => void> => {
    const owned = sessions.get(sender) ?? new Map<string, () => void>();
    sessions.set(sender, owned);
    return owned;
  };

  const open = async (sender: WebContents, id: unknown, start: WatchStart): Promise<void> => {
    if (typeof id !== 'string' || id === '' || id.length > MAX_WATCH_ID) throw new Error('A watch needs an id of 1 to 64 characters');
    const owned = ownedBy(sender);
    if (owned.has(id)) throw new Error(`The watch "${id}" already exists`);
    owned.set(id, () => undefined);
    hook(sender);
    try {
      const stop = await start((change) => {
        if (!sender.isDestroyed()) sender.send('document:watchEvent', id, change);
      });
      if (sessions.get(sender) !== owned || !owned.has(id)) {
        stop();
        return;
      }
      owned.set(id, stop);
    } catch (error) {
      owned.delete(id);
      throw error;
    }
  };

  const close = (sender: WebContents, id: unknown): void => {
    if (typeof id !== 'string') return;
    const owned = sessions.get(sender);
    const stop = owned?.get(id);
    owned?.delete(id);
    stop?.();
  };

  return { open, close };
};

export { createWatchSessions };
