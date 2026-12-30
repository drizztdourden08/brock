/* @layer renderer-shell @kind logic */
import { lobbyBrowse } from '../../../archipelago/lobby';
import { lobbySocketOf } from '../socket/lobby-socket-of';
import type { BrowsedEntry } from './browsed-entry.type';

const entriesOf = async (server: string): Promise<BrowsedEntry[]> => {
  const result = await lobbyBrowse(server, { createSocket: lobbySocketOf(null) });
  return result.ok ? result.lobbies.map((lobby) => ({ server, lobby })) : [];
};

const browseLobbies = async (servers: readonly string[]): Promise<BrowsedEntry[]> =>
  (await Promise.all(servers.map(entriesOf))).flat();

export { browseLobbies };
