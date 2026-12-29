/* @layer core @kind logic */
import type { PlayCtx } from '../session/play-context.type';
import { isSendable } from './is-sendable';
import { sealMessage } from './seal-message';

const sendNext = async (ctx: PlayCtx): Promise<boolean> => {
  const { link } = ctx;
  const message = ctx.outbox.find((candidate) => isSendable(ctx, candidate));
  if (link === null || message === undefined) return false;
  const sealed = await sealMessage(ctx, { ...message, seq: link.nextSeq() });
  if (ctx.link !== link) return false;
  const index = ctx.outbox.indexOf(message);
  if (index === -1) return true;
  ctx.outbox.splice(index, 1);
  link.send(sealed);
  return true;
};

export { sendNext };
