/* @layer core @kind types */
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';

type ProgressGate = {
  sentAt: number;
  waiting: RaceReport | null;
  timer: ReturnType<typeof setTimeout> | null;
};

export type { ProgressGate };
