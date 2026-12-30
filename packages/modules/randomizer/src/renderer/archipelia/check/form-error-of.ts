/* @layer renderer-shell @kind logic */
import { msg, type Text } from '@drizztdourden08/brock-core/i18n';
import type { LobbyProblem, LobbyRef } from '../../../archipelago/lobby';
import { FORM_ERRORS, NOT_LISTED, UNREACHABLE_CODES, labelledErrorsOf } from './form-error.constants';
import type { FormLabels } from './form-labels.type';

const unreachableOf = (server: string, labels: FormLabels): Text =>
  labels.unreachableText?.(server) ?? msg('randomizer:lobby.error.unreachable', { server });

const formErrorOf = (failure: LobbyProblem, server: string, labels: FormLabels, lobby?: LobbyRef): Text => {
  if (failure.code === 'lobby-not-found' && lobby?.joinToken !== undefined) return NOT_LISTED;
  if (UNREACHABLE_CODES.includes(failure.code)) return unreachableOf(server, labels);
  if (failure.code === 'rate-limited') return msg('randomizer:lobby.error.too-many-tries', { seconds: String(failure.retryAfter ?? 60) });
  return labelledErrorsOf(labels)[failure.code] ?? FORM_ERRORS[failure.code] ?? failure.message;
};

export { formErrorOf };
