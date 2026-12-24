/* @layer renderer-shell @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { installLabel } from './behavior/install-label';
import type { FfmpegInstallStepProps } from './FfmpegInstallStep.type';
import './FfmpegInstallStep.css';

const FfmpegInstallStep = ({ state, installing, error, onInstall }: FfmpegInstallStepProps) => {
  const text = useText();
  if (state === null) return <Text className="ffmpeg-install-step__note">{text(msg('tools:install.looking'))}</Text>;

  if (state.status === 'unavailable') {
    return (
      <Box className="ffmpeg-install-step">
        <Text className="ffmpeg-install-step__note">{state.hint === null ? '' : text(state.hint)}</Text>
      </Box>
    );
  }

  return (
    <Box className="ffmpeg-install-step">
      <Text className="ffmpeg-install-step__note">{text(msg('tools:install.needsFfmpeg'))}</Text>
      <Text className="ffmpeg-install-step__note ffmpeg-install-step__note--faint">
        {text(msg('tools:install.oneTime'))}
      </Text>
      {error !== null && <Text className="ffmpeg-install-step__note ffmpeg-install-step__note--bad">{error}</Text>}
      <Button variant="primary" disabled={installing} onClick={onInstall}>
        {text(installLabel(installing, error))}
      </Button>
    </Box>
  );
};

export { FfmpegInstallStep };
