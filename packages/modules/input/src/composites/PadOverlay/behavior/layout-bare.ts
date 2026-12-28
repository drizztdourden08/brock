/* @layer renderer-components @kind logic */
import type { ControllerSilhouetteAnchorSet } from '../../../controller-anchors';
import { NO_ROWS } from '../PadOverlay.constants';
import type { OverlayLayout, OverlayMetrics, OverlaySlotView } from '../PadOverlay.type';
import { fitInputOf } from './fit-input-of';
import { sceneAt } from './scene-at';
import { topScale } from './top-scale';

const layoutBare = (
  slots: readonly OverlaySlotView[], anchors: ControllerSilhouetteAnchorSet, outline: string, metrics: OverlayMetrics,
): OverlayLayout => {
  const input = fitInputOf(slots, anchors, outline, metrics);
  const { frame, parts } = sceneAt(input, Math.max(0, topScale(input)), NO_ROWS);
  return { frame: { ...frame, height: metrics.height }, parts: [...parts], labels: [], clear: true };
};

export { layoutBare };
