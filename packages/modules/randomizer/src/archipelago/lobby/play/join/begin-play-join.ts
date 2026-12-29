/* @layer core @kind logic */
import { PLAY_PROTOCOL_VERSION, validateMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { sha256Hex } from '../../crypto/sha256-hex';
import { invalidCode } from '../../failure';
import { formatLobbyRef } from '../../ref/format-lobby-ref';
import { connectPlaySession } from '../session/connect-play-session';
import { failPlaySession } from '../session/fail-play-session';
import type { PlayCtx } from '../session/play-context.type';
import { buildPlayHello } from './build-play-hello';

const beginPlayJoin = async (ctx: PlayCtx): Promise<void> => {
  const bytes = ctx.config.setupData;
  if (bytes !== undefined) ctx.setupFile = { sha256: await sha256Hex(bytes), kind: 'setup', bytes, size: bytes.length };
  if (formatLobbyRef(ctx.config.lobby) === null) {
    failPlaySession(ctx, invalidCode());
    return;
  }
  const problem = validateMessage('c2s', buildPlayHello(ctx, 1), PLAY_PROTOCOL_VERSION)[0];
  if (problem === undefined) {
    connectPlaySession(ctx);
    return;
  }
  failPlaySession(ctx, { code: 'bad-message', message: problem.message, field: problem.path, forgetToken: false });
};

export { beginPlayJoin };
