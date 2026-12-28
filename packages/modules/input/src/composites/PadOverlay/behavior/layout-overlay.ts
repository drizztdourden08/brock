/* @layer renderer-components @kind logic */
import type { ControllerSilhouetteAnchorSet } from '../../../controller-anchors';
import type { OverlayLayout, OverlayMetrics, OverlaySlotView } from '../PadOverlay.type';
import { fitInputOf } from './fit-input-of';
import { fitLayout } from './fit-layout';

const layoutOverlay = (
  slots: readonly OverlaySlotView[], anchors: ControllerSilhouetteAnchorSet, outline: string, metrics: OverlayMetrics,
): OverlayLayout => fitLayout(fitInputOf(slots, anchors, outline, metrics));

export { layoutOverlay };
