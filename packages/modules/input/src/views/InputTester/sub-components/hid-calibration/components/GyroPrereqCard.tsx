/* @layer renderer-shell @kind component */
import { Box, Text, Button, Icon } from '@drizztdourden08/tessera/primitives';
import { GYRO_DESCRIPTION } from './PrereqCards.constants';
import type { GyroPrereqCardProps } from './PrereqCards.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const GyroPrereqCard = (props: GyroPrereqCardProps) => {
  const text = useText();
  const { gyroState, gyroExcluded, latestBytesLength, onGyroStart, onGyroStop, onGyroRedo, onGyroSkip } = props;

  return (
    <Box className={`hid-cal__prereq-card${gyroState === 'done' ? ' hid-cal__prereq-card--done' : ''}`}>
      <Box className="hid-cal__prereq-title">
        <Text>{gyroState === 'done' ? <Icon name="check" /> : '1.'} {text(msg('input:tester.hid.gyroTitle'))}</Text>
        {gyroState === 'done' && <Text className="hid-cal__prereq-badge">{text(msg('input:tester.hid.excludedCount', { count: gyroExcluded.size }))}</Text>}
      </Box>
      <Text as="p" className="hid-cal__desc">{text(GYRO_DESCRIPTION[gyroState])}</Text>
      <Box className="hid-cal__prereq-actions">
        {gyroState === 'idle' && (
          <>
            <Button variant="primary" size="sm" onClick={onGyroStart} disabled={latestBytesLength === 0}>{text(msg('input:tester.hid.startRecording'))}</Button>
            <Button variant="tertiary" size="sm" onClick={onGyroSkip}>{text(msg('input:tester.common.skip'))}</Button>
          </>
        )}
        {gyroState === 'recording' && (
          <Button variant="danger" size="sm" onClick={onGyroStop}>{text(msg('input:tester.hid.stopRecording'))}</Button>
        )}
        {gyroState === 'done' && (
          <Button variant="tertiary" size="sm" onClick={onGyroRedo}>{text(msg('input:tester.common.redo'))}</Button>
        )}
      </Box>
    </Box>
  );
};

export { GyroPrereqCard };
