/* @layer renderer-components @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { AxisRecordButton } from '../../InputTester';
import type { AxisActionsProps } from '../ControllerPage.type';

const AxisActions = ({ label, getValues, onCalibrate }: AxisActionsProps) => {
  const text = useText();
  return (
    <>
      <AxisRecordButton getValues={getValues} label={label} />
      <Button variant="tertiary" size="sm" onClick={onCalibrate} title={text(msg('input:controller.calibrateNamed', { label }))}>
        {text(msg('input:controller.calibrate'))}
      </Button>
    </>
  );
};

export { AxisActions };
