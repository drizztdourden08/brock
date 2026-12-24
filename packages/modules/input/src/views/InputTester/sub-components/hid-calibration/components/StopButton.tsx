/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import type { StopButtonProps } from './ActionButtons.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const StopButton = ({ onStop }: StopButtonProps) => {
  const text = useText();
  return <Button variant="danger" size="sm" onClick={onStop}>{text(msg('input:tester.common.stop'))}</Button>;
};

export { StopButton };
