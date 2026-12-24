/* @layer renderer-shell @kind logic */
import type { AxisSubStep, InputItem } from './hid-calibration.type';
import type { InstructionTextArgs } from './instruction-text.type';
import { AXIS_LABELS } from './hid-calibration.constants';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const axisInstruction = (item: InputItem, axisSubStep: AxisSubStep): Text => {
  const info = AXIS_LABELS[item.id];
  if (axisSubStep === 'pos') return info?.pos ?? msg('input:tester.hid.axisPos');
  return info?.neg ?? msg('input:tester.hid.axisNeg');
};

const getInstructionText = (args: InstructionTextArgs): Text => {
  const { inputPhaseActive, items, activeIndex, captureState, axisSubStep } = args;
  if (!inputPhaseActive) return '';
  const item = items[activeIndex];
  if (!item) return '';
  if (item.status === 'captured') return msg('input:tester.hid.captured', { label: item.label });
  if (captureState === 'confirming-press') return msg('input:tester.hid.detecting', { label: item.label });
  if (captureState === 'waiting-release') return msg('input:tester.hid.release', { label: item.label });
  if (item.kind === 'button') return msg('input:tester.hid.pressButton', { label: item.label });
  return axisInstruction(item, axisSubStep);
};

export { getInstructionText };
