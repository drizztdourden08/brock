/* @layer renderer-shell @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { PlayToggleButtons } from './PlayToggleButtons';
import './TrackActions.css';
import type { TrackActionsProps } from './TrackActions.type';

const TrackActions = (props: TrackActionsProps) => {
  const { trackNum, hasAudio, controls } = props;
  const { onPreview, onStopPreview, onPlayOriginal } = controls;
  const t = useT();

  return (
    <Box className="msu-track-row__actions">
      <PlayToggleButtons
        subject={t('msu:studio.slot', { number: trackNum })}
        playLabel={t('msu:studio.previewSlot', { number: trackNum })}
        hasReplacement={hasAudio}
        playing={controls.playing === trackNum}
        playingOriginal={controls.playingOriginal === trackNum}
        onPlay={() => onPreview(trackNum)}
        onStop={onStopPreview}
        onPlayOriginal={() => onPlayOriginal(trackNum)}
      />
    </Box>
  );
};

export { TrackActions };
