/* @layer renderer-shell @kind test */
import { describe, expect, it } from 'vitest';
import type { InventorySlot } from '../src/contract/inventory.type';
import { slotView } from '../src/renderer/inventory/behavior/slot-view';
import { InventorySlotCell } from '../src/renderer/inventory/TrackerInventory/sub-components/InventorySlotCell';

const slot = { id: 'sword', label: 'Sword', tiers: ['sword-1', 'sword-2'] };

const cellWith = (shown: InventorySlot, ...held: string[]): unknown => InventorySlotCell({ slot: shown, view: slotView(shown, new Set(held)), art: null }).props;
const cellOf = (...held: string[]): unknown => cellWith(slot, ...held);

describe('S1 an inventory slot', { tags: ['standard'] }, () => {
  it('is dimmed as a whole while the item is missing', () => {
    expect(cellOf()).toMatchObject({ className: 'inventory-slot inventory-slot--missing', title: 'Sword' });
  });

  it('is not dimmed once a tier is held, and names the tier', () => {
    expect(cellOf('sword-1')).toMatchObject({ className: 'inventory-slot', title: 'Sword 1' });
    expect(cellOf('sword-1', 'sword-2')).toMatchObject({ className: 'inventory-slot', title: 'Sword 2' });
  });

  it('shows the name of the held tier without its number, and the number where a tier has no name', () => {
    const named = { ...slot, tierLabels: ['Fighter Sword'] };
    expect(cellWith(named)).toMatchObject({ title: 'Sword' });
    expect(cellWith(named, 'sword-1')).toMatchObject({ title: 'Fighter Sword' });
    expect(cellWith(named, 'sword-2')).toMatchObject({ title: 'Sword 2' });
  });
});
