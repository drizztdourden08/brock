/* @layer core @kind types */
import type {
  EventAppend,
  LiveSend,
  MemberRemove,
  PictureSend,
  PlaceCommit,
  PlaceReveal,
  PlaceSeal,
  RaceBegin,
  RaceCancel,
  RaceEnd,
  RaceLate,
  RaceReport,
  RelaySend,
  RoundBegin,
  RoundEnd,
  SeekAnswer,
  SeekFound,
  TableKeeper,
} from '@drizztdourden08/archipelia-lobby-protocol';

type OutboxMessage =
  | RaceReport
  | RaceBegin
  | RaceCancel
  | RaceEnd
  | RaceLate
  | MemberRemove
  | RoundBegin
  | RoundEnd
  | PlaceCommit
  | PlaceReveal
  | PlaceSeal
  | SeekFound
  | SeekAnswer
  | EventAppend
  | TableKeeper
  | RelaySend
  | LiveSend
  | PictureSend;

export type { OutboxMessage };
