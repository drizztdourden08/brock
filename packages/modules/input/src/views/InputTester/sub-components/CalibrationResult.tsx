/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Box, Text, Button } from '@drizztdourden08/tessera/primitives';
import type { CalibrationResultProps } from './CalibrationResult.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './CalibrationResult.css';

const CalibrationResult = (props: CalibrationResultProps) => {
  const text = useText();
  const { calibration } = props;
  const copyResult = useCallback(() => navigator.clipboard.writeText(JSON.stringify(calibration, null, 2)), [calibration]);
  const inputCount = Object.keys(calibration.buttons).length + Object.keys(calibration.axes).length;

  return (
    <Box className="calibration-result">
      <Box className="calibration-result__header">
        <Text className="calibration-result__title">{calibration.name}</Text>
        <Text className="calibration-result__meta">{text(msg('input:tester.cal.inputsMapped', { count: inputCount }))}</Text>
        <Button variant="tertiary" size="sm" onClick={copyResult}>{text(msg('input:tester.common.copyJson'))}</Button>
      </Box>
      <Box as="pre" className="calibration-result__json">{JSON.stringify(calibration, null, 2)}</Box>
    </Box>
  );
};

export { CalibrationResult };
