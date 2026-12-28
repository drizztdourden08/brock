/* @layer renderer-components @kind logic */
import { DETAIL_LINE_RATIO, MIN_UNDERLINE_SAMPLE, NAME_LINE_RATIO, UNDERLINE_GAP } from '../PadOverlay.constants';
import type { OverlayMetrics, OverlaySlotView } from '../PadOverlay.type';
import { detailSamples } from './detail-samples';
import type { LabelSize } from './placement.type';

const labelSize = (slot: OverlaySlotView, { measure, fontPx, directionNames }: OverlayMetrics): LabelSize => {
  const samples = detailSamples(slot, directionNames);
  return {
    w: Math.max(measure.name(slot.label), measure.name(MIN_UNDERLINE_SAMPLE), ...samples.map((sample) => measure.detail(sample))),
    up: UNDERLINE_GAP + fontPx * NAME_LINE_RATIO,
    down: UNDERLINE_GAP + (samples.length > 0 ? fontPx * DETAIL_LINE_RATIO : 0),
  };
};

export { labelSize };
