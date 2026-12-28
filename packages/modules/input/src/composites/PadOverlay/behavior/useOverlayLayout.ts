/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { OverlayLayout, OverlayMetrics, PadDrawing } from '../PadOverlay.type';
import { LAYOUT_DELAY_MS } from '../PadOverlay.constants';
import { cachedLayout } from './cached-layout';
import { layoutBare } from './layout-bare';

const useOverlayLayout = ({ outline, anchors, slots, names = true, directionNames }: PadDrawing, metrics: OverlayMetrics | null): OverlayLayout | null => {
  const [layout, setLayout] = useState<OverlayLayout | null>(null);

  useEffect(() => {
    if (!metrics) return undefined;
    const layoutOf = names ? cachedLayout : layoutBare;
    const timer = setTimeout(() => setLayout(layoutOf(slots, anchors, outline, { ...metrics, directionNames })), LAYOUT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [slots, anchors, outline, names, directionNames, metrics]);

  return layout;
};

export { useOverlayLayout };
