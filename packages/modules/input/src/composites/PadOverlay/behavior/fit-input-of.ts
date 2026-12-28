/* @layer renderer-components @kind logic */
import type { ControllerSilhouetteAnchorSet } from '../../../controller-anchors';
import { LABEL_GAP } from '../PadOverlay.constants';
import type { OverlayMetrics, OverlaySlotView } from '../PadOverlay.type';
import { contentBounds } from './content-bounds';
import { labelSize } from './label-size';
import { outlinePoints } from './outline-points';
import type { FitInput } from './placement.type';
import { rawParts } from './raw-parts';

const fitInputOf = (
  slots: readonly OverlaySlotView[], anchors: ControllerSilhouetteAnchorSet, outline: string, metrics: OverlayMetrics,
): FitInput => {
  const raw = rawParts(slots, anchors);
  const sizes = new Map(raw.map((part) => [part.slot.anchor, labelSize(part.slot, metrics)]));
  const tallest = Math.max(0, ...[...sizes.values()].map((size) => size.up + size.down));
  return {
    raw,
    bounds: contentBounds(outline, raw),
    points: outlinePoints(outline),
    metrics,
    sizes,
    rowH: tallest + LABEL_GAP,
  };
};

export { fitInputOf };
