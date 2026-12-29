/* @layer core @kind types */
import type { EventBody } from '@drizztdourden08/archipelia-lobby-protocol';

type PlayTableTools = {
  append: (kind: string, body: EventBody) => boolean;
  setKeeper: (keeping: { keeper?: string; kinds: string[] }) => boolean;
};

export type { PlayTableTools };
