/* @layer renderer-components @kind logic */
import { DPAD_DIRECTIONS } from '../../DpadCross';
import { DIRECTION_NAMES } from '../PadOverlay.constants';
import type { PartState } from '../PadOverlay.type';

const describeDpad = (state: PartState | undefined, names = DIRECTION_NAMES): string | undefined => {
  const held = DPAD_DIRECTIONS.filter((direction) => state?.dpad?.[direction]);
  return held.length > 0 ? held.map((direction) => names[direction]).join(' + ') : undefined;
};

export { describeDpad };
