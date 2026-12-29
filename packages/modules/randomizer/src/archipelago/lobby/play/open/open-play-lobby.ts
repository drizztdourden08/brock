/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION, validateMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { lobbyRequest } from '../../request/lobby-request';
import { buildOpenMessage } from './build-open-message';
import type { PlayOpenConfig, PlayOpenDeps, PlayOpenResult } from './open-play-lobby.type';

const openPlayLobby = (config: PlayOpenConfig, deps: PlayOpenDeps = {}): Promise<PlayOpenResult> => {
  const problem = validateMessage('c2s', buildOpenMessage(config, 1), PLAY_PROTOCOL_VERSION)[0];
  if (problem !== undefined) {
    const { message, path } = problem;
    return Promise.resolve({ ok: false, failure: { code: 'bad-message', message, field: path, forgetToken: false } });
  }
  return lobbyRequest<PlayOpenResult, PlayServerMessage>({
    server: config.server,
    deps,
    version: PLAY_PROTOCOL_VERSION,
    build: (seq) => buildOpenMessage(config, seq),
    pick: (message) => (message.type === 'lobby.open.reply' ? { ok: true, lobby: message.lobby } : null),
    failed: (failure) => ({ ok: false, failure }),
  });
};

export { openPlayLobby };
