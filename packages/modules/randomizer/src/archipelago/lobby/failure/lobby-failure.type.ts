/* @layer core @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ErrorCode } from '@drizztdourden08/archipelia-lobby-protocol';

type LobbyFailureCode =
  | ErrorCode
  | 'connection-failed'
  | 'connection-lost'
  | 'timeout'
  | 'closed'
  | 'upload-failed';

type LobbyProblem = {
  code: LobbyFailureCode;
  message: Text;
  field?: string;
  slot?: string;
  retryAfter?: number;
  supported?: number[];
  lobbyAp?: string;
};

type LobbyFailure = LobbyProblem & { forgetToken: boolean };

export type { LobbyFailure, LobbyFailureCode, LobbyProblem };
