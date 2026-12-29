/* @layer core @kind logic */
import type { SharedSetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { PlayCtx } from '../session/play-context.type';
import type { PlaySetupCheck } from '../session/play-state.type';
import { fetchSetupData } from './fetch-setup-data';
import type { SetupFailureKey } from './fetch-setup-data.type';

const failed = (key: SetupFailureKey): PlaySetupCheck => ({ status: 'failed', problem: { message: msg(key) } });

const checkData = async (ctx: PlayCtx, setup: SharedSetup, data: Uint8Array | null): Promise<PlaySetupCheck> => {
  const { checkSetup } = ctx.deps;
  if (checkSetup === undefined) return setup.facts.length === 0 ? { status: 'ok' } : failed('randomizer:lobby.failure.setup-check');
  try {
    const problem = await checkSetup(setup, data);
    return problem === null ? { status: 'ok' } : { status: 'failed', problem };
  } catch {
    return failed('randomizer:lobby.failure.setup-check');
  }
};

const checkSharedSetup = async (ctx: PlayCtx, setup: SharedSetup): Promise<PlaySetupCheck> => {
  const fetched = await fetchSetupData(ctx, setup.data);
  if (fetched.problem !== null) return failed(fetched.problem);
  return checkData(ctx, setup, fetched.data);
};

export { checkSharedSetup };
