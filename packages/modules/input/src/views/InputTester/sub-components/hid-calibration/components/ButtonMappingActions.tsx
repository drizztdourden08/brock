/* @layer renderer-shell @kind component */
import { useCallback } from 'react';
import { Box, Text, Button } from '@drizztdourden08/tessera/primitives';
import type { ButtonMappingActionsProps } from './ButtonMapping.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const ButtonMappingActions = (props: ButtonMappingActionsProps) => {
  const text = useText();
  const {
    activeIndex, inputPhaseActive, autoAdvance, onStartButtons, onSkip, onGoBack, setAutoAdvanceWrapped, setInputPhaseActiveWrapped,
  } = props;
  const stopAuto = useCallback(() => setAutoAdvanceWrapped(false), [setAutoAdvanceWrapped]);
  const pauseInput = useCallback(() => setInputPhaseActiveWrapped(false), [setInputPhaseActiveWrapped]);

  if (!inputPhaseActive) {
    return (
      <Box className="hid-cal__prereq-actions">
        <Button variant="primary" size="sm" onClick={onStartButtons}>
          {text(msg('input:tester.hid.autoAdvanceAll'))}
        </Button>
      </Box>
    );
  }

  if (autoAdvance) {
    return (
      <Box className="hid-cal__prereq-actions">
        <Button variant="tertiary" size="sm" onClick={onGoBack} disabled={activeIndex <= 0}>{text(msg('input:tester.common.back'))}</Button>
        <Button variant="tertiary" size="sm" onClick={onSkip}>{text(msg('input:tester.common.skip'))}</Button>
        <Button variant="tertiary" size="sm" onClick={stopAuto}>{text(msg('input:tester.hid.stopAuto'))}</Button>
        <Button variant="tertiary" size="sm" onClick={pauseInput}>{text(msg('input:tester.hid.pause'))}</Button>
      </Box>
    );
  }

  return (
    <Box className="hid-cal__prereq-actions">
      <Text className="hid-cal__manual-hint">
        {text(msg('input:tester.hid.manualHint'))}
      </Text>
      <Button variant="tertiary" size="sm" onClick={pauseInput}>{text(msg('input:tester.hid.deselect'))}</Button>
    </Box>
  );
};

export { ButtonMappingActions };
