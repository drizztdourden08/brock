/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { LobbyFailure } from './lobby-failure.type';

const connectionFailed = (server: string): LobbyFailure => ({
  code: 'connection-failed',
  message: msg('randomizer:lobby.failure.connection-failed', { server }),
  forgetToken: false,
});

export { connectionFailed };
