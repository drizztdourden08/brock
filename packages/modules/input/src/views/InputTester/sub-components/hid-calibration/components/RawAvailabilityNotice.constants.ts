/* @layer renderer-shell @kind constants */
import type { RawCaptureFailureReason } from '../../../../../capture.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const REASON_TEXT: Record<RawCaptureFailureReason, Text> = {
  'unavailable-exclusive': msg('input:tester.hid.heldElsewhere'),
  'not-found': msg('input:tester.wizard.notHid'),
  error: msg('input:tester.hid.captureError'),
};

export { REASON_TEXT };
