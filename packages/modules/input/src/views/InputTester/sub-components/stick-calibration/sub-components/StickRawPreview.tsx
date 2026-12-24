/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { STICK_RAW_CENTER } from '../stick-calibration.constants';
import type { StickStepProps } from '../stick-calibration.type';
import { StickCircle } from './StickCircle';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const toUnit = (raw: number): number => (raw - STICK_RAW_CENTER) / STICK_RAW_CENTER;

const StickRawPreview = ({ cal }: Pick<StickStepProps, 'cal'>) => {
  const text = useText();
  const { calibrateLeft, calibrateRight, rawLX, rawLY, rawRX, rawRY } = cal;
  return (
    <>
      <Box className="stick-cal__circles stick-cal__circles--top">
        {calibrateLeft && <StickCircle x={toUnit(rawLX)} y={-toUnit(rawLY)} label={text(msg('input:tester.stick.lRaw'))} />}
        {calibrateRight && <StickCircle x={toUnit(rawRX)} y={-toUnit(rawRY)} label={text(msg('input:tester.stick.rRaw'))} />}
      </Box>
      <Box className="stick-cal__raw-row">
        {calibrateLeft && <Text>{text(msg('input:tester.stick.raw', { x: String(rawLX), y: String(rawLY) }))}</Text>}
        {calibrateRight && <Text>{text(msg('input:tester.stick.raw', { x: String(rawRX), y: String(rawRY) }))}</Text>}
      </Box>
    </>
  );
};

export { StickRawPreview };
