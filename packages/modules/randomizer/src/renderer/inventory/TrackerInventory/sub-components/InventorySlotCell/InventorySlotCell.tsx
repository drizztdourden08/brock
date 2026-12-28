/* @layer renderer-shell @kind component */
import { Box, Center, Image, Text } from '@drizztdourden08/tessera/primitives';
import type { InventorySlotCellProps } from './InventorySlotCell.type';
import './InventorySlotCell.css';

const InventorySlotCell = ({ slot, view, art }: InventorySlotCellProps) => {
  const missing = view.level === 0;
  const label = view.tiered && !missing ? `${slot.label} ${view.level}` : slot.label;
  const fallback = <Center><Text tone="faint">{slot.label.slice(0, 2)}</Text></Center>;
  return (
    <Box className={`inventory-slot${missing ? ' inventory-slot--missing' : ''}`} title={label}>
      <Box className="inventory-slot__art">
        {art === null ? fallback : <Image src={art} alt={label} draggable={false} pixelated frame fit="contain" aspectRatio={1} fallback={fallback} />}
      </Box>
      <Text variant="caption" className="inventory-slot__label">{label}</Text>
    </Box>
  );
};

export { InventorySlotCell };
