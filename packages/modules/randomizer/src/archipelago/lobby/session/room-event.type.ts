/* @layer core @kind types */
import type { RoomState } from '@drizztdourden08/archipelia-lobby-protocol';
import type { GenerationFailure, LobbyStart } from './lobby-state.type';

type RoomEvent =
  | ({ type: 'generation-failed' } & GenerationFailure)
  | { type: 'started'; started: LobbyStart }
  | { type: 'room'; state: RoomState; address: string | null };

export type { RoomEvent };
