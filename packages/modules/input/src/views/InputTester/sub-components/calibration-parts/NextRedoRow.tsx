/* @layer renderer-shell @kind component */
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import type { NextRedoRowProps } from './calibration-parts.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const NextRedoRow = ({ onNext, onRedo }: NextRedoRowProps) => {
  const text = useText();
  return (
    <Box className="cal-wizard__row">
      <Button variant="primary" size="sm" onClick={onNext}>{text(msg('input:tester.common.next'))}</Button>
      <Button variant="tertiary" size="sm" onClick={onRedo}>{text(msg('input:tester.common.redo'))}</Button>
    </Box>
  );
};

export { NextRedoRow };
