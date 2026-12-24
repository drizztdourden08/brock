/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import type { CalibrationLogProps } from './CalibrationLog.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './CalibrationLog.css';

const CalibrationLog = (props: CalibrationLogProps) => {
  const text = useText();
  const { log, logRef } = props;
  const copyLog = useCallback(() => navigator.clipboard.writeText(log.join('\n')), [log]);

  return (
    <Box className="hid-cal__step">
      <Box className="hid-cal__step-title hid-cal__log-title">
        {text(msg('input:tester.hid.log'))}
        <Button variant="tertiary" size="sm" onClick={copyLog}>{text(msg('input:tester.hid.copy'))}</Button>
      </Box>
      <Box ref={logRef} className="input-cal__log hid-cal__log-box">
        {log.length === 0 && <Box className="input-cal__log-entry">{text(msg('input:tester.hid.waiting'))}</Box>}
        {log.map((entry, i) => (
          <Box key={i} className="input-cal__log-entry hid-cal__log-line">{entry}</Box>
        ))}
      </Box>
    </Box>
  );
};

export { CalibrationLog };
