/* @layer core @kind logic */
import type { RelayMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { decodeBase64 } from '../../crypto/decode-base64';
import { emitPlayEvent } from '../session/emit-play-event';
import type { PlayCtx } from '../session/play-context.type';

const onRelayMessage = (ctx: PlayCtx, { from, to, data }: RelayMessage): void => {
  const bytes = decodeBase64(data);
  if (bytes !== null) emitPlayEvent(ctx, { type: 'relay', from, to: to ?? null, data: bytes });
};

export { onRelayMessage };
