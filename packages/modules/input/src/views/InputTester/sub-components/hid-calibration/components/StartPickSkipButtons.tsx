/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import type { StartPickSkipButtonsProps } from './ActionButtons.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const StartPickSkipButtons = ({ onStart, onPick, onSkip, disabled }: StartPickSkipButtonsProps) => {
  const text = useText();
  return (
    <>
      <Button variant="primary" size="sm" onClick={onStart} disabled={disabled}>{text(msg('input:tester.hid.start'))}</Button>
      <Button variant="tertiary" size="sm" onClick={onPick} disabled={disabled}>{text(msg('input:tester.hid.pick'))}</Button>
      <Button variant="tertiary" size="sm" onClick={onSkip} disabled={disabled}>{text(msg('input:tester.common.skip'))}</Button>
    </>
  );
};

export { StartPickSkipButtons };
