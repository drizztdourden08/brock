/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { ByteGridLegendProps } from './ByteGrid.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const ByteGridLegend = (props: ByteGridLegendProps) => {
  const text = useText();
  const { gyroState, stickPickMode, triggerPickMode } = props;

  return (
    <Box className="hid-cal__byte-legend">
      <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--unknown" /> {text(msg('input:tester.hid.unknown'))}</Text>
      <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--excluded" /> {text(msg('input:tester.hid.excluded'))}</Text>
      <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--stick" /> {text(msg('input:tester.hid.stick'))}</Text>
      <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--trigger" /> {text(msg('input:tester.hid.trigger'))}</Text>
      <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--button" /> {text(msg('input:tester.hid.button'))}</Text>
      <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--changed" /> {text(msg('input:tester.hid.changed'))}</Text>
      {gyroState === 'recording' && (
        <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--gyro" /> {text(msg('input:tester.hid.gyro'))}</Text>
      )}
      {stickPickMode && (
        <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--selected" /> {text(msg('input:tester.hid.selected'))}</Text>
      )}
      {triggerPickMode && (
        <Text><Text className="hid-cal__legend-swatch hid-cal__legend-swatch--selected" /> {text(msg('input:tester.hid.selected'))}</Text>
      )}
    </Box>
  );
};

export { ByteGridLegend };
