/* @layer renderer-shell @kind component */
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import type { ReviewActionsProps } from './calibration-parts.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const ReviewActions = ({ onSave, onBack, onStartOver }: ReviewActionsProps) => {
  const text = useText();
  return (
    <Box className="cal-wizard__actions cal-wizard__actions--wide">
      <Button variant="primary" size="sm" onClick={onSave}>{text(msg('input:tester.cal.save'))}</Button>
      <Button variant="tertiary" size="sm" onClick={onBack}>{text(msg('input:tester.common.back'))}</Button>
      <Button variant="tertiary" size="sm" onClick={onStartOver}>{text(msg('input:tester.cal.startOver'))}</Button>
    </Box>
  );
};

export { ReviewActions };
