/* @layer renderer-shell @kind component */
import { Box, Text, Button } from '@drizztdourden08/tessera/primitives';
import type { CalibrationHeaderProps } from './calibration-parts.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './CalibrationHeader.css';

const CalibrationHeader = ({ title, onCancel }: CalibrationHeaderProps) => {
  const text = useText();
  return (
    <Box className="input-cal__header">
      <Text className="input-cal__title">{title}</Text>
      <Box className="cal-wizard__row">
        <Button variant="tertiary" size="sm" onClick={onCancel}>{text(msg('input:tester.common.cancel'))}</Button>
      </Box>
    </Box>
  );
};

export { CalibrationHeader };
