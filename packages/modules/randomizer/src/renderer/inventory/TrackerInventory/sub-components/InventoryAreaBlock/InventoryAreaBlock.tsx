/* @layer renderer-shell @kind component */
import { Grid, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { slotView } from '../../../behavior/slot-view';
import { InventorySlotCell } from '../InventorySlotCell';
import { SLOT_MIN_WIDTH } from './InventoryAreaBlock.constants';
import type { InventoryAreaBlockProps } from './InventoryAreaBlock.type';

const InventoryAreaBlock = ({ area, held, artOf }: InventoryAreaBlockProps) => (
  <Stack gap="xs">
    {area.label !== undefined && <Text variant="caption" tone="faint">{area.label}</Text>}
    {area.rows.map((row, index) => (
      <Grid key={`${area.id}-${index}`} minColWidth={SLOT_MIN_WIDTH} gap="sm">
        {row.map((slot) => {
          const view = slotView(slot, held);
          return <InventorySlotCell key={slot.id} slot={slot} view={view} art={artOf?.(view.artKey) ?? null} />;
        })}
      </Grid>
    ))}
  </Stack>
);

export { InventoryAreaBlock };
