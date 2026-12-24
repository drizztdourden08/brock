/* @layer renderer-shell @kind component */
import { Button } from '@drizztdourden08/tessera/primitives';
import type { BackNextActionsProps } from './diagnostics-steps.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const BackNextActions = ({ cancelAction, onBack, onNext, backDisabled, nextDisabled }: BackNextActionsProps) => {
  const text = useText();
  return (
    <>
      {cancelAction}
      <Button variant="secondary" onClick={onBack} disabled={backDisabled}>{text(msg('input:tester.common.back'))}</Button>
      <Button variant="primary" onClick={onNext} disabled={nextDisabled}>{text(msg('input:tester.common.next'))}</Button>
    </>
  );
};

export { BackNextActions };
