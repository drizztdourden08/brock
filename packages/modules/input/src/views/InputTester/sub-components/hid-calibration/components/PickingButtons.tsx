/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import type { PickingButtonsProps } from './ActionButtons.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const PickingButtons = ({ onConfirm, onCancel, confirmDisabled, children }: PickingButtonsProps) => {
  const text = useText();
  return (
    <>
      <Button variant="primary" size="sm" onClick={onConfirm} disabled={confirmDisabled}>
        {children}
      </Button>
      <Button variant="danger" size="sm" onClick={onCancel}>{text(msg('input:tester.common.cancel'))}</Button>
    </>
  );
};

export { PickingButtons };
