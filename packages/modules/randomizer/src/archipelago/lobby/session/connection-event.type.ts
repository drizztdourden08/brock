/* @layer core @kind types */
import type { LobbyFailure, LobbyProblem } from '../failure';

type ConnectionEvent =
  | { type: 'problem'; problem: LobbyProblem }
  | { type: 'reconnecting'; attempt: number; delayMs: number }
  | { type: 'failed'; failure: LobbyFailure }
  | { type: 'closed'; reason: 'left' | 'caller' };

export type { ConnectionEvent };
