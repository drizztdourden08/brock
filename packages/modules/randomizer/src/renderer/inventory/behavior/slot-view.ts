/* @layer renderer-shell @kind logic */
import type { InventorySlot } from '../../../contract/inventory.type';
import type { SlotView } from './slot-view.type';

const labelOf = ({ label, tiers, tierLabels }: InventorySlot, level: number): string => {
  if (level === 0) return label;
  return tierLabels?.[level - 1] ?? (tiers.length > 1 ? `${label} ${level}` : label);
};

const slotView = (slot: InventorySlot, held: ReadonlySet<string>): SlotView => {
  let level = 0;
  slot.tiers.forEach((tier, index) => {
    if (held.has(tier)) level = index + 1;
  });
  const shown = slot.tiers[Math.max(level - 1, 0)];
  return { level, label: labelOf(slot, level), artKey: shown ?? slot.id };
};

export { slotView };
