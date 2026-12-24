/* @layer renderer-shell @kind component */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { useT } from '@drizztdourden08/brock-react';
import { Status, Box, Text } from '@drizztdourden08/tessera/primitives';
import type { MsuFileMetadata } from '../../packs';
import { formatBytes } from '@drizztdourden08/brock-core';
import { FilePlayer, clock } from '../audition';
import { useFileRename } from './behavior/useFileRename';
import { FileActions } from './FileActions';
import { FileNameCell } from './FileNameCell';
import { listSummary } from './sound-labels';
import { UNKNOWN } from './FileRow.constants';
import type { FileRowProps } from './FileRow.type';

const channelName = (channels: number, t: I18n['t']): string => {
  if (channels === 1) return t('msu:file.mono');
  if (channels === 2) return t('msu:file.stereo');
  return t('msu:file.channels', { count: channels });
};

const loopTextOf = (seconds: number | null | undefined, t: I18n['t']): string => {
  if (seconds === undefined) return UNKNOWN;
  if (seconds === null) return t('msu:file.loopNone');
  return clock(seconds);
};

const rateSpec = (file: MsuFileMetadata, t: I18n['t']): string => {
  const { sampleRate, channels } = file;
  if (sampleRate === null || channels === null) return UNKNOWN;
  return t('msu:file.spec', { rate: (sampleRate / 1000).toFixed(1), channels: channelName(channels, t) });
};

const FileRow = (props: FileRowProps) => {
  const { file, usedBy, loopSeconds, playing, loading, audition, busy, readOnly, onPlay, onRename, onDelete } = props;
  const t = useT();
  const rename = useFileRename({ name: file.name, onRename });

  return (
    <Box className={`msu-file-entry${playing ? ' msu-file-entry--playing' : ''}`}>
      <Box className="msu-file-row">
        <FileNameCell name={file.name} busy={busy} readOnly={readOnly} rename={rename} />

        <Box className="msu-file-row__cell"><Status tone="neutral">{file.ext}</Status></Box>
        <Text className="msu-file-row__spec">{formatBytes(file.size)}</Text>
        <Text
          className="msu-file-row__spec"
          title={file.durationSeconds === null ? t('msu:ui.lengthUnknown') : t('msu:ui.length')}
        >
          {file.durationSeconds === null ? UNKNOWN : clock(file.durationSeconds)}
        </Text>
        <Text className="msu-file-row__spec" title={t('msu:ui.specTitle')}>{rateSpec(file, t)}</Text>
        <Text
          className="msu-file-row__spec"
          title={loopSeconds === undefined ? t('msu:ui.repeatUnknown') : t('msu:ui.repeatFrom')}
        >
          {loopTextOf(loopSeconds, t)}
        </Text>

        <Box className="msu-file-row__cell">
          {usedBy.length === 0 ? (
            <Status tone="warning">{t('msu:file.unused')}</Status>
          ) : (
            <Text className="msu-file-row__used" title={usedBy.join(', ')}>{listSummary(usedBy, t)}</Text>
          )}
        </Box>

        <FileActions
          name={file.name}
          playing={playing}
          loading={loading}
          busy={busy}
          readOnly={readOnly}
          onPlay={onPlay}
          onDelete={onDelete}
        />
      </Box>

      {playing && audition !== null && <FilePlayer audition={audition} />}
    </Box>
  );
};

export { FileRow };
