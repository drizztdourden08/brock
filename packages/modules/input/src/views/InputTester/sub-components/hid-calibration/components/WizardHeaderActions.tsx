/* @layer renderer-shell @kind component */
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { COPY_LABEL, SAVE_LABEL } from './WizardHeaderActions.constants';
import type { WizardHeaderActionsProps } from './WizardHeaderActions.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const WizardHeaderActions = (props: WizardHeaderActionsProps) => {
  const text = useText();
  const { copyStatus, saveStatus, capturedCount, onCopyJson, onSaveDebugFile, onFinish, onCancel } = props;
  return (
    <Box className="hid-cal__header-actions">
      <Button variant={copyStatus === 'error' ? 'danger' : 'tertiary'} size="sm" onClick={onCopyJson} title={text(msg('input:tester.hid.copyTitle'))}>
        {text(COPY_LABEL[copyStatus])}
      </Button>
      <Button variant={saveStatus === 'error' ? 'danger' : 'tertiary'} size="sm" onClick={onSaveDebugFile} title={text(msg('input:tester.hid.saveTitle'))}>
        {text(SAVE_LABEL[saveStatus])}
      </Button>
      <Button variant="primary" size="sm" onClick={onFinish} disabled={capturedCount === 0}>
        {text(msg('input:tester.hid.finish'))}
      </Button>
      <Button variant="danger" size="sm" onClick={onCancel}>{text(msg('input:tester.common.cancel'))}</Button>
    </Box>
  );
};

export { WizardHeaderActions };
