/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Box, Text, Button } from '@drizztdourden08/tessera/primitives';
import type { StickStepProps } from '../stick-calibration.type';
import { StickCircle } from './StickCircle';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { ROTATE_TEXT, SLOW_TEXT } from '../stick-calibration.constants';

const normalizeToRange = (raw: number, center: number, min: number, max: number) =>
  (raw - center) / Math.max(max - center, center - min, 1);

const StickRangeStep = ({ cal, target }: StickStepProps) => {
  const text = useText();
  const { rangeMinMax: mm, rangeDone, centerValues: c, setStep } = cal;
  const { calibrateLeft, calibrateRight, rawLX, rawLY, rawRX, rawRY } = cal;
  const goReview = useCallback(() => setStep('review'), [setStep]);
  const goCenter = useCallback(() => setStep('center'), [setStep]);
  const valuesClass = calibrateLeft && calibrateRight ? 'stick-cal__values stick-cal__values--pair' : 'stick-cal__values';

  return (
    <Box>
      <Text as="p" className="cal-wizard__para">
        <Text as="strong">{text(SLOW_TEXT[target ?? 'both'])}</Text> {text(msg('input:tester.stick.toEdge'))}
      </Text>
      <Box className={`${valuesClass} stick-cal__values--range`}>
        {calibrateLeft && (
          <Box>
            <Box className="stick-cal__stick-head">{text(msg('input:tester.stick.left'))}</Box>
            <Box>{text(msg('input:tester.stick.xRange', { min: String(mm.lxMin), max: String(mm.lxMax), delta: String(mm.lxMax - mm.lxMin) }))}</Box>
            <Box>{text(msg('input:tester.stick.yRange', { min: String(mm.lyMin), max: String(mm.lyMax), delta: String(mm.lyMax - mm.lyMin) }))}</Box>
          </Box>
        )}
        {calibrateRight && (
          <Box>
            <Box className="stick-cal__stick-head">{text(msg('input:tester.stick.right'))}</Box>
            <Box>{text(msg('input:tester.stick.xRange', { min: String(mm.rxMin), max: String(mm.rxMax), delta: String(mm.rxMax - mm.rxMin) }))}</Box>
            <Box>{text(msg('input:tester.stick.yRange', { min: String(mm.ryMin), max: String(mm.ryMax), delta: String(mm.ryMax - mm.ryMin) }))}</Box>
          </Box>
        )}
      </Box>
      <Box className="stick-cal__circles">
        {calibrateLeft && <StickCircle
          x={normalizeToRange(rawLX, c.lx, mm.lxMin, mm.lxMax)}
          y={-normalizeToRange(rawLY, c.ly, mm.lyMin, mm.lyMax)}
          label={text(msg('input:tester.stick.l'))} />}
        {calibrateRight && <StickCircle
          x={normalizeToRange(rawRX, c.rx, mm.rxMin, mm.rxMax)}
          y={-normalizeToRange(rawRY, c.ry, mm.ryMin, mm.ryMax)}
          label={text(msg('input:tester.stick.r'))} />}
      </Box>
      <Box className="cal-wizard__actions">
        <Button variant="primary" size="sm" onClick={goReview} disabled={!rangeDone}>{text(msg('input:tester.common.next'))}</Button>
        <Button variant="tertiary" size="sm" onClick={goCenter}>{text(msg('input:tester.common.back'))}</Button>
        {!rangeDone && (
          <Text className="cal-wizard__hint">
            {text(ROTATE_TEXT[target ?? 'both'])}
          </Text>
        )}
      </Box>
    </Box>
  );
};

export { StickRangeStep };
