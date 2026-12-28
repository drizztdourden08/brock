/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { DirectionNames } from '../../../composites/PadOverlay';

const directionNamesOf = (text: (value: Text) => string): DirectionNames => ({
  up: text(msg('input:overlay.direction.up')),
  right: text(msg('input:overlay.direction.right')),
  down: text(msg('input:overlay.direction.down')),
  left: text(msg('input:overlay.direction.left')),
});

export { directionNamesOf };
