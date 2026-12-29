/* @layer core @kind types */
import type { EventRow } from '@drizztdourden08/archipelia-lobby-protocol';

type PlayTable = { keeper: string | null; kinds: string[]; events: EventRow[]; ready: boolean };

export type { PlayTable };
