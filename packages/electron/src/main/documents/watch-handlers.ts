/* @layer electron-main @kind logic */
import type { MainContext } from '../types/main-context.type';
import { createWatchSessions } from './watch-sessions';

const registerWatchHandlers = ({ handle, documents }: Pick<MainContext, 'handle' | 'documents'>): void => {
  const sessions = createWatchSessions();

  handle('document:watch', (event, id, folder, options) => sessions.open(event.sender, id, (listener) => documents.watch(folder, options, listener)));

  handle('document:watchFile', (event, id, path) => sessions.open(event.sender, id, (listener) => documents.watchFile(path, listener)));

  handle('document:unwatch', (event, id) => {
    sessions.close(event.sender, id);
    return Promise.resolve();
  });
};

export { registerWatchHandlers };
