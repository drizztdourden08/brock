/* @layer core @kind logic */
import type { PlayPoint } from './play-seek-tools.type';

const pointOf = ({ x, y }: PlayPoint): PlayPoint => ({
  ...(x === undefined ? {} : { x }),
  ...(y === undefined ? {} : { y }),
});

export { pointOf };
