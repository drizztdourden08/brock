/* @layer renderer-components @kind logic */
import { DIRECTION_NAMES, FACE_DIRECTIONS } from '../PadOverlay.constants';
import type { OverlaySlotView } from '../PadOverlay.type';

const faceDirection = (slot: OverlaySlotView, names = DIRECTION_NAMES): string | undefined => {
  const direction = slot.kind === 'button' ? FACE_DIRECTIONS[slot.anchor] : undefined;
  return direction && names[direction];
};

export { faceDirection };
