/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import type { FlashButtonProps } from './diagnostics-steps.type';
import { useText } from '@drizztdourden08/brock-react';

const FlashButton = (props: FlashButtonProps) => {
  const text = useText();
  const { status, onClick, labels } = props;

  return (
    <Button variant={status === 'error' ? 'danger' : 'tertiary'} onClick={onClick}>
      {text(labels[status])}
    </Button>
  );
};

export { FlashButton };
