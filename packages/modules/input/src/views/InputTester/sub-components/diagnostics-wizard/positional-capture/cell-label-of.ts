/* @layer renderer-shell @kind logic */
import { CELL_STATE_KEYS } from './positional-capture.constants';
import type { CellState } from './positional-capture.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const cellLabelOf = (label: string, state: CellState, result: string | undefined): Text => {
  if (result && state === 'done') return msg('input:tester.positional.cellFired', { label, result });
  return msg(CELL_STATE_KEYS[state], { label });
};

export { cellLabelOf };
