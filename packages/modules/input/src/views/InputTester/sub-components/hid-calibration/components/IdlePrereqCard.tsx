/* @layer renderer-shell @kind component */
import { Box, Text, Button, Icon } from '@drizztdourden08/tessera/primitives';
import { IDLE_DESCRIPTION } from './PrereqCards.constants';
import type { IdlePrereqCardProps } from './PrereqCards.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const IdlePrereqCard = (props: IdlePrereqCardProps) => {
  const text = useText();
  const { idleState, latestBytesLength, onIdleCapture, onIdleRedo } = props;

  return (
    <Box className={`hid-cal__prereq-card${idleState === 'done' ? ' hid-cal__prereq-card--done' : ''}`}>
      <Box className="hid-cal__prereq-title">
        <Text>{idleState === 'done' ? <Icon name="check" /> : '2.'} {text(msg('input:tester.hid.idleTitle'))}</Text>
      </Box>
      <Text as="p" className="hid-cal__desc">{text(IDLE_DESCRIPTION[idleState])}</Text>
      <Box className="hid-cal__prereq-actions">
        {idleState === 'idle' && (
          <Button variant="primary" size="sm" onClick={onIdleCapture} disabled={latestBytesLength === 0}>{text(msg('input:tester.hid.captureIdle'))}</Button>
        )}
        {idleState === 'done' && (
          <Button variant="tertiary" size="sm" onClick={onIdleRedo}>{text(msg('input:tester.common.redo'))}</Button>
        )}
      </Box>
    </Box>
  );
};

export { IdlePrereqCard };
