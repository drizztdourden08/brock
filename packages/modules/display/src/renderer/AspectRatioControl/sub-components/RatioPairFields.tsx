/* @layer renderer-shell @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Box, NumberInput, Text } from '@drizztdourden08/tessera/primitives';
import type { RatioPairFieldsProps } from '../AspectRatioControl.type';

const RatioPairFields = (props: RatioPairFieldsProps) => {
  const { w, h, check, onWidth, onHeight, disabled = false } = props;
  const text = useText();
  return (
    <Box className="aspect-ratio-control__pair">
      <Box className="aspect-ratio-control__pair-row">
        <NumberInput buttons="sides" aria-label={text(msg('display:ratio.width'))} min={1} step={1} value={w} disabled={disabled} onChange={onWidth} />
        <Text className="aspect-ratio-control__detected">:</Text>
        <NumberInput buttons="sides" aria-label={text(msg('display:ratio.height'))} min={1} step={1} value={h} disabled={disabled} onChange={onHeight} />
      </Box>
      {check.error !== undefined && <Text className="aspect-ratio-control__capped">{text(check.error)}</Text>}
    </Box>
  );
};

export { RatioPairFields };
