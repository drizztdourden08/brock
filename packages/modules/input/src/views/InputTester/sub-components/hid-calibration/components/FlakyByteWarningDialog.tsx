/* @layer renderer-shell @kind component */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Box, Button, Checkbox, Text } from '@drizztdourden08/tessera/primitives';
import type { FlakyByteWarningDialogProps } from './FlakyByteWarningDialog.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './FlakyByteWarningDialog.css';

const FlakyByteWarningDialog = (props: FlakyByteWarningDialogProps) => {
  const text = useText();
  const { open, flakyBytes, liveRanges, onExcludeAndContinue, onContinueAnyway, onCancel } = props;
  const [selected, setSelected] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (open) setSelected(new Set(flakyBytes.map((b) => b.byteIndex)));
  }, [open, flakyBytes]);

  const toggle = (byteIndex: number, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(byteIndex); else next.delete(byteIndex);
      return next;
    });
  };

  const selectAll = useCallback(() => setSelected(new Set(flakyBytes.map((b) => b.byteIndex))), [flakyBytes]);
  const excludeSelected = useCallback(() => onExcludeAndContinue(Array.from(selected)), [onExcludeAndContinue, selected]);
  const actions = useMemo(() => (
    <>
      <Button variant="tertiary" size="sm" onClick={onContinueAnyway}>{text(msg('input:tester.hid.startAnyway'))}</Button>
      <Button variant="primary" size="sm" onClick={excludeSelected} disabled={selected.size === 0}>
        {text(msg('input:tester.hid.excludeStart'))}
      </Button>
    </>
  ), [onContinueAnyway, excludeSelected, selected.size, text]);

  return (
    <DialogShell
      open={open}
      onClose={onCancel}
      title={text(msg('input:tester.hid.flakyTitle'))}
      actions={actions}
    >
      <Box className="flaky-byte-dialog__desc">
        {text(msg('input:tester.hid.flakyText'))}
      </Box>
      <Box className="flaky-byte-dialog__header-row">
        <Text className="flaky-byte-dialog__count">{text(msg('input:tester.hid.flagged', { count: flakyBytes.length }))}</Text>
        <Button variant="tertiary" size="sm" onClick={selectAll}>{text(msg('input:tester.hid.selectAll'))}</Button>
      </Box>
      <Box className="flaky-byte-dialog__list">
        {flakyBytes.map(({ byteIndex, range }) => (
          <Box key={byteIndex} className="flaky-byte-dialog__row">
            <Checkbox
              checked={selected.has(byteIndex)}
              onChange={(checked) => toggle(byteIndex, checked)}
              label={text(msg('input:tester.hid.byte', { index: byteIndex }))}
            />
            <Text className="flaky-byte-dialog__range">{text(msg('input:tester.hid.moving', { range: liveRanges[byteIndex] ?? range }))}</Text>
          </Box>
        ))}
      </Box>
    </DialogShell>
  );
};

export { FlakyByteWarningDialog };
