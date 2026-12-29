/* @layer core @kind logic */
import { PROTOCOL_NAME } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSIONS } from '../../lobby.constants';
import { formatLobbyRef } from '../../ref/format-lobby-ref';
import type { PlayCtx } from '../session/play-context.type';
import { playCapabilities } from './play-capabilities';

const buildPlayHello = (ctx: PlayCtx, seq: number): PlayHello => {
  const { config, deps, state } = ctx;
  const hello: PlayHello = {
    type: 'hello',
    seq,
    protocol: { name: PROTOCOL_NAME, versions: PLAY_PROTOCOL_VERSIONS },
    lobby: formatLobbyRef(config.lobby) ?? config.lobby,
    resume: state.token,
    client: config.client,
    player: { displayName: config.displayName },
    game: config.game,
    buildCode: config.buildCode,
    capabilities: playCapabilities(config, deps),
  };
  if (config.archipelago !== undefined) hello.archipelago = config.archipelago;
  if (config.hostToken !== undefined) hello.host = config.hostToken;
  if (deps.identity !== undefined) hello.identity = { alg: 'ed25519', publicKey: deps.identity.publicKey };
  return hello;
};

export { buildPlayHello };
