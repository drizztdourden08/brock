/* @layer renderer-shell @kind test */
import { describe, expect, it } from 'vitest';
import { slotView } from '../src/renderer/inventory/behavior/slot-view';
import { InventorySlotCell } from '../src/renderer/inventory/TrackerInventory/sub-components/InventorySlotCell';

const slot = { id: 'sword', label: 'Sword', tiers: ['sword-1', 'sword-2'] };

const cellOf = (...held: string[]): { className: string; title: string } =>
  InventorySlotCell({ slot, view: slotView(slot, new Set(held)), art: null }).props;

describe('S1 an inventory slot', { tags: ['standard'] }, () => {
  it('is dimmed as a whole while the item is missing', () => {
    expect(cellOf().className).toBe('inventory-slot inventory-slot--missing');
    expect(cellOf().title).toBe('Sword');
  });

  it('is not dimmed once a tier is held, and names the tier', () => {
    expect(cellOf('sword-1').className).toBe('inventory-slot');
    expect(cellOf('sword-1', 'sword-2').title).toBe('Sword 2');
  });
});
