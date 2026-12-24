/* @layer renderer-shell @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { DropZone, Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '../studio-kit';
import { SoundGroupField } from './SoundGroupField';
import { syncGroupOf } from './behavior/sound-manifest';
import { AUDIO_ACCEPT, AUDIO_ACCEPT_HINT } from './msu.constants';
import type { SoundAudioSectionProps } from './SoundAudioSection.type';

const SoundAudioSection = (props: SoundAudioSectionProps) => {
  const { pack, channel, row, sound, manifest, saveBase, readOnly, onReload } = props;
  const t = useT();
  const text = useText();
  const unclaimed = row.layerCount === 0;

  return (
    <StudioSection title={t('msu:pack.audio')}>
      {unclaimed && !readOnly && (
        <Text variant="caption" tone="muted">
          {t('msu:sounds.fromChip')}
        </Text>
      )}
      <DropZone
        accept={AUDIO_ACCEPT}
        label={sound.uploading ? t('msu:sounds.addingAudio') : t('msu:sounds.dropAudio')}
        hint={text(AUDIO_ACCEPT_HINT)}
        disabled={sound.uploading || readOnly}
        onDrop={sound.handleUpload}
      />
      {!unclaimed && (
        <SoundGroupField
          pack={pack}
          channel={channel}
          soundId={row.soundId}
          group={syncGroupOf(manifest, channel, row.soundId)}
          saveBase={saveBase}
          disabled={readOnly}
          onSaved={onReload}
        />
      )}
    </StudioSection>
  );
};

export { SoundAudioSection };
