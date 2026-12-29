/* @layer core @kind types */
import type {
  MemberRemove,
  RaceBegin,
  RaceCancel,
  RaceEnd,
  RaceLate,
  RaceReport,
} from '@drizztdourden08/archipelia-lobby-protocol';

type OutboxMessage = RaceReport | RaceBegin | RaceCancel | RaceEnd | RaceLate | MemberRemove;

export type { OutboxMessage };
