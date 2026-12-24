/* @layer renderer-shell @kind logic */
import { hex } from '../hid-analysis';
import type { ByteCellTitleParams } from './ByteGrid.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const byteCellTitle = (params: ByteCellTitleParams): Text => {
  const { index, value, status, pickMode, isPicked, activeItem } = params;
  if (pickMode === 'stick') return isPicked ? msg('input:tester.hid.deselectStick', { index }) : msg('input:tester.hid.selectStick', { index });
  if (pickMode === 'trigger') return isPicked ? msg('input:tester.hid.deselectTrigger', { index }) : msg('input:tester.hid.selectTrigger', { index });
  if (activeItem?.status === 'active') return msg('input:tester.hid.assign', { index, hex: hex(value), value, label: activeItem.label });
  return msg('input:tester.hid.toggle', { index, hex: hex(value), value, status });
};

export { byteCellTitle };
