/* @layer renderer-shell @kind constants */
import type { GyroState, IdleState } from '../hid-calibration.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const GYRO_DESCRIPTION: Record<GyroState, Text> = {
  idle: msg('input:tester.hid.gyroIdle'),
  recording: msg('input:tester.hid.gyroRecording'),
  done: msg('input:tester.hid.gyroDone'),
};

const IDLE_DESCRIPTION: Record<IdleState, Text> = {
  idle: msg('input:tester.hid.baselineIdle'),
  done: msg('input:tester.hid.baselineDone'),
};

export { GYRO_DESCRIPTION, IDLE_DESCRIPTION };
