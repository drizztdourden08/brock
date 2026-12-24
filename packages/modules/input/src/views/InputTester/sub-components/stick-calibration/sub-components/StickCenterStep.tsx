/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { NextRedoRow, SamplingProgress } from '../../calibration-parts';
import type { StickStepProps } from '../stick-calibration.type';
import { StickRawPreview } from './StickRawPreview';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { LEAVE_TEXT } from '../stick-calibration.constants';

const StickCenterStep = ({ cal, target }: StickStepProps) => {
  const text = useText();
  const { centerDone, centerProgress, centerValues, startCenter, goToRange, calibrateLeft, calibrateRight } = cal;
  const valuesClass = calibrateLeft && calibrateRight ? 'stick-cal__values stick-cal__values--pair' : 'stick-cal__values';

  return (
    <Box>
      <Text as="p" className="cal-wizard__para">
        <Text as="strong">{text(LEAVE_TEXT[target ?? 'both'])}</Text>
      </Text>
      {!centerDone ? (
        <SamplingProgress progress={centerProgress} />
      ) : (
        <Box>
          <Box className={valuesClass}>
            {calibrateLeft && <Box>{text(msg('input:tester.stick.lCenter', { x: String(centerValues.lx), y: String(centerValues.ly) }))}</Box>}
            {calibrateRight && <Box>{text(msg('input:tester.stick.rCenter', { x: String(centerValues.rx), y: String(centerValues.ry) }))}</Box>}
          </Box>
          <NextRedoRow onNext={goToRange} onRedo={startCenter} />
        </Box>
      )}
      <StickRawPreview cal={cal} />
    </Box>
  );
};

export { StickCenterStep };
