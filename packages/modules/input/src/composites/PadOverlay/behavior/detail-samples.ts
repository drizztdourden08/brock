/* @layer renderer-components @kind logic */
import { DETAIL_SAMPLES, DIRECTION_NAMES } from '../PadOverlay.constants';
import type { OverlaySlotView } from '../PadOverlay.type';
import { faceDirection } from './face-direction';

const detailSamples = (slot: OverlaySlotView, names = DIRECTION_NAMES): string[] => {
  if (slot.kind === 'dpad') return [names.up, names.down].flatMap((first) => [names.left, names.right].map((second) => `${first} + ${second}`));
  return [faceDirection(slot, names) ?? DETAIL_SAMPLES[slot.kind]].filter(Boolean);
};

export { detailSamples };
