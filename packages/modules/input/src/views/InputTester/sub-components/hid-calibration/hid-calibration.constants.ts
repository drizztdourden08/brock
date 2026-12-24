/* @layer renderer-shell @kind constants */
import type { ByteColorKey, ByteStatus } from './hid-calibration.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const STICK_IDS = new Set(['leftX', 'leftY', 'rightX', 'rightY']);
const TRIGGER_IDS = new Set(['leftTrigger', 'rightTrigger']);

const ANALOG_THRESHOLD_DELTA = 30;

const STICK_RANGE_THRESHOLD = 60;
const STICK_STABLE_FRAMES = 8;
const CONFIRM_FRAMES = 5;

const AXIS_LABELS: Record<string, { pos: Text; neg: Text }> = {
  leftX:  { pos: msg('input:tester.hid.leftXPos'),  neg: msg('input:tester.hid.leftXNeg') },
  leftY:  { pos: msg('input:tester.hid.leftYPos'),   neg: msg('input:tester.hid.leftYNeg') },
  rightX: { pos: msg('input:tester.hid.rightXPos'), neg: msg('input:tester.hid.rightXNeg') },
  rightY: { pos: msg('input:tester.hid.rightYPos'),  neg: msg('input:tester.hid.rightYNeg') },
};

const TRIGGER_RANGE_THRESHOLD = 40;
const TRIGGER_STABLE_FRAMES = 6;

const BYTE_COLOR_KEY_BY_STATUS: Record<ByteStatus, ByteColorKey> = {
  unknown: 'unknown',
  idle: 'unknown',
  counter: 'unknown',
  excluded: 'excluded',
  stick: 'stick',
  trigger: 'trigger',
  button: 'button',
};

const BYTE_MAX = 255;
const BYTE_MID = 128;

export {
  BYTE_COLOR_KEY_BY_STATUS,
  BYTE_MAX,
  BYTE_MID,
  ANALOG_THRESHOLD_DELTA,
  AXIS_LABELS,
  CONFIRM_FRAMES,
  STICK_IDS,
  STICK_RANGE_THRESHOLD,
  STICK_STABLE_FRAMES,
  TRIGGER_IDS,
  TRIGGER_RANGE_THRESHOLD,
  TRIGGER_STABLE_FRAMES,
};
