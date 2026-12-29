/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';

const sendPing = (ctx: PlayCtx): void => {
  const { link } = ctx;
  link?.send({ type: 'time.ping', seq: link.nextSeq(), sent: Math.round(ctx.now()) });
};

export { sendPing };
