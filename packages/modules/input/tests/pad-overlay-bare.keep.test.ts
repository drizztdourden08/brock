/* @layer renderer-components @kind test */
import { CONTROLLER_SILHOUETTE_PATHS } from '@drizztdourden08/tessera/composites';
import { describe, expect, it } from 'vitest';
import { layoutBare } from '../src/composites/PadOverlay/behavior/layout-bare';
import { slotFrame } from '../src/composites/PadOverlay/behavior/slot-frame';
import type { OverlayMetrics, OverlaySlotView } from '../src/composites/PadOverlay/PadOverlay.type';
import { CONTROLLER_SILHOUETTE_ANCHORS } from '../src/controller-anchors';
import { FAMILY_OVERLAYS } from '../src/pad-overlay/family-overlays.constants';

const metricsOf = (width: number, height: number): OverlayMetrics =>
  ({ width, height, fontPx: 14, measure: { name: (text) => text.length * 8, detail: (text) => text.length * 8 } });

const layoutsAt = (width: number, height: number) => Object.values(FAMILY_OVERLAYS).map(({ variant, slots }) => {
  const views = slots.map((slot): OverlaySlotView => ({ ...slot, label: slot.anchor }));
  const anchors = CONTROLLER_SILHOUETTE_ANCHORS[variant];
  const placed = views.map((view) => view.anchor).filter((anchor) => slotFrame(anchor, anchors) !== null);
  return { placed, layout: layoutBare(views, anchors, CONTROLLER_SILHOUETTE_PATHS[variant], metricsOf(width, height)) };
});

describe('B1 a pad drawn without names', { tags: ['standard'] }, () => {
  it.each([[600, 400], [90, 60], [300, 60]])('draws every part the outline has a place for inside a box of %i by %i, with no callout', (width, height) => {
    for (const { placed, layout } of layoutsAt(width, height)) {
      expect(layout.labels).toEqual([]);
      expect(layout.parts.map((part) => part.slot.anchor)).toEqual(placed);
      expect(layout.frame).toMatchObject({ width, height });
      for (const { x, y, radius } of layout.parts) {
        expect(x - radius).toBeGreaterThanOrEqual(0);
        expect(x + radius).toBeLessThanOrEqual(width);
        expect(y - radius).toBeGreaterThanOrEqual(0);
        expect(y + radius).toBeLessThanOrEqual(height);
      }
    }
  });

  it('has a place on the outline for every button a family lists', () => {
    for (const { variant, slots } of Object.values(FAMILY_OVERLAYS)) {
      const missing = slots.map((slot) => slot.anchor).filter((anchor) => slotFrame(anchor, CONTROLLER_SILHOUETTE_ANCHORS[variant]) === null);
      expect(missing).toEqual([]);
    }
  });

  it('never turns inside out in a box too small to draw in', () => {
    for (const { layout } of layoutsAt(10, 10)) expect(layout.frame.scale).toBe(0);
  });
});
