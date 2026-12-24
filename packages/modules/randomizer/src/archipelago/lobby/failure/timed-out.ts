/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { LobbyFailure } from './lobby-failure.type';

const timedOut = (): LobbyFailure => ({
  code: 'timeout',
  message: msg('randomizer:lobby.failure.timed-out'),
  forgetToken: false,
});

export { timedOut };
