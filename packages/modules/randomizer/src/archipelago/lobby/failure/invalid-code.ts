/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { LobbyFailure } from './lobby-failure.type';

const invalidCode = (): LobbyFailure => ({
  code: 'lobby-not-found',
  message: msg('randomizer:lobby.failure.invalid-code'),
  field: 'lobby.code',
  forgetToken: false,
});

export { invalidCode };
