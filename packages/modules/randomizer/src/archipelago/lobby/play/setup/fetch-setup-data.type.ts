/* @layer core @kind types */
type SetupFailureKey =
  | 'randomizer:lobby.failure.setup-mismatch'
  | 'randomizer:lobby.failure.setup-unavailable'
  | 'randomizer:lobby.failure.setup-check';

type FetchedSetupData = { data: Uint8Array | null; problem: null } | { data: null; problem: SetupFailureKey };

export type { FetchedSetupData, SetupFailureKey };
