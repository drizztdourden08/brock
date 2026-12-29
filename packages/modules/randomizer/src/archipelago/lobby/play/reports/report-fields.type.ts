/* @layer core @kind types */
import type { Progress } from '@drizztdourden08/archipelia-lobby-protocol';

type ReportFields =
  | { kind: 'ready'; ready: boolean }
  | { kind: 'started' }
  | { kind: 'progress'; progress: Progress }
  | { kind: 'paused'; paused: boolean }
  | { kind: 'finished'; timeMs: number; runHash: string }
  | { kind: 'forfeit' };

export type { ReportFields };
