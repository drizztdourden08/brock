/* @layer renderer-shell @kind component */
import { Box, Text, Spinner } from '@drizztdourden08/tessera/primitives';
import type { LayoutStage } from '../diagnostics-wizard.type';
import type { LayoutCaptureOverlayProps } from './diagnostics-steps.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text as UiText } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const stageLabel = (stage: LayoutStage, deviceName: string | undefined): UiText => {
  if (stage === 'starting') return msg('input:tester.wizard.startingSdl');
  if (stage === 'fetching') return deviceName === undefined ? msg('input:tester.wizard.fetchingController') : msg('input:tester.wizard.fetching', { name: deviceName });
  if (stage === 'stopping') return msg('input:tester.wizard.stoppingSdl');
  return msg('input:tester.wizard.layoutFailed');
};

const LayoutCaptureOverlay = ({ stage, deviceName }: LayoutCaptureOverlayProps) => {
  const text = useText();
  if (stage === 'idle' || stage === 'done') return null;
  const failed = stage === 'error';

  return (
    <Box className="diagnostics-wizard__overlay" role="status" aria-live="polite">
      <Box className="diagnostics-wizard__overlay-inner">
        {!failed && <Spinner />}
        <Text className="diagnostics-wizard__overlay-label">{text(stageLabel(stage, deviceName))}</Text>
        {failed && (
          <Text className="diagnostics-wizard__overlay-hint">
            {text(msg('input:tester.wizard.layoutTimeout'))}
          </Text>
        )}
      </Box>
    </Box>
  );
};

export { LayoutCaptureOverlay };
