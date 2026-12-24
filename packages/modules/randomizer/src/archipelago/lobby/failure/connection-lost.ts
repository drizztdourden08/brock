/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { LobbyFailure } from './lobby-failure.type';

const connectionLost = (): LobbyFailure => ({
  code: 'connection-lost',
  message: msg('randomizer:lobby.failure.connection-lost'),
  forgetToken: false,
});

export { connectionLost };
