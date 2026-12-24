/* @layer renderer-shell @kind component */
import { useEffect } from 'react';
import { Box, Checkbox, Text } from '@drizztdourden08/tessera/primitives';
import { ButtonMappingActions } from '../../hid-calibration/components/ButtonMappingActions';
import { usePositionalOneByOne } from '../positional-capture/usePositionalOneByOne';
import type { PositionalCaptureStepProps } from './diagnostics-steps.type';
import { HoldStatusLine } from './HoldStatusLine';
import { PositionalCaptureCall } from './PositionalCaptureCall';
import { PositionalCaptureGrid } from './PositionalCaptureGrid';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const PositionalCaptureStep = (props: PositionalCaptureStepProps) => {
  const text = useText();
  const { restoreStatus, deviceKey, resolvedDevice, autoCapture, onAutoCaptureChange, onRecordsChange } = props;
  const active = restoreStatus === 'done';
  const capture = usePositionalOneByOne({ deviceKey, active, resolvedDevice, autoCapture, onAutoCaptureChange });
  const current = capture.inputPhaseActive ? capture.items[capture.activeIndex] ?? null : null;

  useEffect(() => { onRecordsChange(capture.records); }, [capture.records, onRecordsChange]);

  return (
    <>
      <HoldStatusLine
        status={restoreStatus}
        pendingText={text(msg('input:tester.wizard.restoringHold'))}
        doneText={text(msg('input:tester.wizard.holdBack'))}
        errorText={text(msg('input:tester.wizard.restoreError'))}
      />

      {active && deviceKey === null && (
        <Text as="p" className="diagnostics-wizard__pos-warning">{text(msg('input:tester.wizard.noDevice'))}</Text>
      )}

      {active && deviceKey !== null && (
        <Box className="pos-step">
          <Text as="p">{text(msg('input:tester.wizard.eachInput'))}</Text>
          <Checkbox label={text(msg('input:tester.wizard.autoCapture'))} checked={capture.autoCapture} onChange={capture.onAutoCaptureToggle} />
          <PositionalCaptureCall
            call={{
              current,
              instruction: capture.instruction,
              answered: capture.capturedCount,
              total: capture.items.length,
              paused: !capture.inputPhaseActive,
            }}
          />
          <PositionalCaptureGrid
            items={capture.items}
            activeIndex={capture.activeIndex}
            inputPhaseActive={capture.inputPhaseActive}
            onSelect={capture.onClickItem}
            onClear={capture.onClearItem}
          />
          <Box className="pos-actions">
            <ButtonMappingActions
              activeIndex={capture.activeIndex}
              inputPhaseActive={capture.inputPhaseActive}
              autoAdvance={capture.autoAdvance}
              onStartButtons={capture.onStartButtons}
              onSkip={capture.onSkip}
              onGoBack={capture.onGoBack}
              setAutoAdvanceWrapped={capture.setAutoAdvanceWrapped}
              setInputPhaseActiveWrapped={capture.setInputPhaseActiveWrapped}
            />
          </Box>
        </Box>
      )}
    </>
  );
};

export { PositionalCaptureStep };
