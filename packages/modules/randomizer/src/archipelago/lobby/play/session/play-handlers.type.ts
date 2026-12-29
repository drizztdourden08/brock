/* @layer core @kind types */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayCtx } from './play-context.type';

type PlayHandlers = {
  [K in PlayServerMessage['type']]?: (ctx: PlayCtx, message: Extract<PlayServerMessage, { type: K }>) => void;
};

export type { PlayHandlers };
