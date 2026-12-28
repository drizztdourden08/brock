/* @layer renderer-components @kind test */
import { CONTROLLER_SILHOUETTE_PATHS } from '@drizztdourden08/tessera/composites';
import { describe, expect, it } from 'vitest';
import { layoutBare } from '../src/composites/PadOverlay/behavior/layout-bare';
import type { OverlayMetrics, OverlaySlotView } from '../src/composites/PadOverlay/PadOverlay.type';
import { CONTROLLER_SILHOUETTE_ANCHORS } from '../src/controller-anchors';
import { FAMILY_OVERLAYS } from '../src/pad-overlay/family-overlays.constants';

const metricsOf = (width: number, height: number): OverlayMetrics =>
  ({ width, height, fontPx: 14, measure: { name: (text) => text.length * 8, detail: (text) => text.length * 8 } });

const layoutsAt = (width: number, height: number) => Object.values(FAMILY_OVERLAYS).map(({ variant, slots }) => {
  const views = slots.map((slot): OverlaySlotView => ({ ...slot, label: slot.anchor }));
  return { views, layout: layoutBare(views, CONTROLLER_SILHOUETTE_ANCHORS[variant], CONTROLLER_SILHOUETTE_PATHS[variant], metricsOf(width, height)) };
});

describe('B1 a pad drawn without names', { tags: ['standard'] }, () => {
  it.each([[600, 400], [90, 60], [300, 60]])('draws every part inside a box of %i by %i, with no callout', (width, height) => {
    for (const { views, layout } of layoutsAt(width, height)) {
      expect(layout.labels).toEqual([]);
      expect(layout.parts.map((part) => part.slot.anchor)).toEqual(views.map((view) => view.anchor));
      expect(layout.frame).toMatchObject({ width, height });
      for (const { x, y, radius } of layout.parts) {
        expect(x - radius).toBeGreaterThanOrEqual(0);
        expect(x + radius).toBeLessThanOrEqual(width);
        expect(y - radius).toBeGreaterThanOrEqual(0);
        expect(y + radius).toBeLessThanOrEqual(height);
      }
    }
  });

  it('never turns inside out in a box too small to draw in', () => {
    for (const { layout } of layoutsAt(10, 10)) expect(layout.frame.scale).toBe(0);
  });
});
