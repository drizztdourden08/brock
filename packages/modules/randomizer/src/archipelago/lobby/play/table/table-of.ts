/* @layer core @kind logic */
import type { PlayTable } from './play-table.type';

const tableOf = (table: PlayTable | null): PlayTable => table ?? { keeper: null, kinds: [], events: [], ready: false };

export { tableOf };
