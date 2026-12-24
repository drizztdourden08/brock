/* @layer renderer-shell @kind logic */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';
import { HOST_NAME } from './lobby-draft.constants';

const hostNameMessage = (host: unknown): Message | undefined =>
  host === null || host === undefined || HOST_NAME.test(String(host)) ? undefined : msg('randomizer:lobby.error.host-name');

export { hostNameMessage };
