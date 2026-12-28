/* @layer renderer-shell @kind logic */
import { pickSeat } from '../../../archipelago/lobby';
import type { LobbyEvent, LobbyJoinState, LobbySession, UploadProgress } from '../../../archipelago/lobby';
import type { RandomizerProfileConfig } from '../../../augment';
import { formErrorOf } from '../check/form-error-of';
import type { LobbyCheckOk } from '../check/lobby-check.type';
import { formLabelsOf } from '../game/form-labels-of';
import type { ArchipeliaMembership } from '../membership/membership.type';
import type { JoinFormOptions, JoinOutcome } from './join-input.type';
import { startJoin } from './start-join';

const sentOf = (uploads: readonly UploadProgress[]): number => {
  const total = uploads.reduce((sum, upload) => sum + upload.size, 0);
  return total === 0 ? 0 : uploads.reduce((sum, upload) => sum + (upload.done ? upload.size : upload.sent), 0) / total;
};

const membershipOf = (check: LobbyCheckOk, state: LobbyJoinState): ArchipeliaMembership => ({
  server: check.server,
  lobby: check.lobby,
  ap: check.ap,
  lobbyName: state.lobby?.name ?? check.name,
  memberId: state.memberId ?? '',
  ...(state.token === null ? {} : { token: state.token }),
  state: state.admission === 'approved' ? { kind: 'approved' } : { kind: 'pending' },
  updatedAt: Date.now(),
});

const endOf = (check: LobbyCheckOk, session: LobbySession, event: LobbyEvent, state: LobbyJoinState): JoinOutcome | null => {
  const labels = formLabelsOf();
  if (event.type === 'failed') return { ok: false, error: formErrorOf(event.failure, check.server, labels, check.lobby), code: event.failure.code };
  if (event.type === 'closed') return { ok: false, error: formErrorOf({ code: 'closed', message: '' }, check.server, labels), code: 'closed' };
  if (event.type === 'problem' && event.problem.code === 'slot-name-taken') {
    session.leave();
    return { ok: false, error: formErrorOf(event.problem, check.server, labels), code: event.problem.code };
  }
  if (state.uploadsDone && state.token !== null) return { ok: true, session, membership: membershipOf(check, state) };
  return null;
};

const isAborted = (signal: AbortSignal | undefined): boolean => signal?.aborted === true;

const abortedOf = (check: LobbyCheckOk): JoinOutcome => ({
  ok: false, error: formErrorOf({ code: 'closed', message: '' }, check.server, formLabelsOf()), code: 'aborted',
});

const joinFromForm = async (
  check: LobbyCheckOk, config: RandomizerProfileConfig, options: JoinFormOptions,
): Promise<JoinOutcome> => {
  const { wanted, onProgress, signal } = options;
  if (isAborted(signal)) return abortedOf(check);
  const picked = wanted === null ? null : pickSeat(check.seats, wanted);
  const seat = picked?.ok === true ? picked.seat : undefined;
  const started = await startJoin({ server: check.server, lobby: check.lobby, ap: check.ap, config, seat });
  if ('error' in started) return { ok: false, error: started.error };
  const { session } = started;
  if (isAborted(signal)) {
    session.close();
    return abortedOf(check);
  }
  return new Promise((resolve) => {
    const finish = (end: JoinOutcome): void => {
      stop();
      signal?.removeEventListener('abort', onAbort);
      resolve(end);
    };
    const onAbort = (): void => {
      finish(abortedOf(check));
      session.close();
    };
    const stop = session.subscribe((event, state) => {
      if (state.uploads.length > 0) onProgress(sentOf(state.uploads));
      const end = endOf(check, session, event, state);
      if (end !== null) finish(end);
    });
    signal?.addEventListener('abort', onAbort, { once: true });
  });
};

export { joinFromForm };
