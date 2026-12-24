/* @layer renderer-shell @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Icon, IconButton } from '@drizztdourden08/tessera/primitives';
import type { PlayOriginalButtonProps } from './PlayOriginalButton.type';

const PlayOriginalButton = (props: PlayOriginalButtonProps) => {
  const { subject, hasReplacement, playingOriginal, onPlayOriginal } = props;
  const t = useT();
  return (
    <IconButton
      variant="ghost"
      size="sm"
      label={playingOriginal
        ? t('msu:studio.stopSubject', { subject })
        : t(hasReplacement ? 'msu:studio.playOriginalCompare' : 'msu:studio.playOriginal', { subject })}
      active={playingOriginal}
      onClick={onPlayOriginal}
    >
      <Icon name={playingOriginal ? 'square' : 'volume-2'} />
    </IconButton>
  );
};

export { PlayOriginalButton };
