/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import { isDurable } from './is-durable';
import type { OutboxMessage } from './outbox.type';

const isSendable = (ctx: PlayCtx, message: OutboxMessage): boolean =>
  !isDurable(message) || (ctx.state.phase !== 'open' && ctx.state.phase !== 'countdown');

export { isSendable };
