/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const STICK_SIDES = ['left', 'right'] as const;

const STICK_AXES = {
  left: { label: msg('input:tester.hid.leftStick'), xId: 'leftX', yId: 'leftY' },
  right: { label: msg('input:tester.hid.rightStick'), xId: 'rightX', yId: 'rightY' },
} as const;

export { STICK_SIDES, STICK_AXES };
