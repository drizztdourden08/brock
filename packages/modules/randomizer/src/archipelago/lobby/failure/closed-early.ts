/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { LobbyFailure } from './lobby-failure.type';

const closedEarly = (): LobbyFailure => ({
  code: 'closed',
  message: msg('randomizer:lobby.failure.closed-early'),
  forgetToken: false,
});

export { closedEarly };
