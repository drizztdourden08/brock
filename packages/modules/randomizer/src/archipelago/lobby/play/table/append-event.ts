/* @layer core @kind logic */
import { EVENT_BODY_MAX_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { EventBody } from '@drizztdourden08/archipelia-lobby-protocol';
import { sendTool } from '../reports/send-tool';
import type { PlayCtx } from '../session/play-context.type';

const appendEvent = (ctx: PlayCtx, kind: string, body: EventBody): boolean =>
  new TextEncoder().encode(JSON.stringify(body)).length <= EVENT_BODY_MAX_BYTES &&
  sendTool(ctx, { type: 'event.append', kind, body });

export { appendEvent };
