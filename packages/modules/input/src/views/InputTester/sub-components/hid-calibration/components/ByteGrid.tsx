/* @layer renderer-shell @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { ByteCell } from './ByteCell';
import { ByteGridLegend } from './ByteGridLegend';
import type { ByteGridProps } from './ByteGrid.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './ByteGrid.css';

const ByteGrid = (props: ByteGridProps) => {
  const text = useText();
  const { latestBytes, gyroState, stickPickMode, triggerPickMode, lastReportId } = props;

  return (
    <Box className="hid-cal__step">
      <Box className="hid-cal__step-title">{text(msg('input:tester.hid.liveBytes', { report: lastReportId.toString(16) }))}</Box>
      <Box className="hid-cal__byte-grid">
        {Array.from(latestBytes).map((b, i) => <ByteCell key={i} index={i} value={b} grid={props} />)}
      </Box>
      {latestBytes.length === 0 && <Box className="hid-cal__desc">{text(msg('input:tester.hid.waitingReports'))}</Box>}
      <ByteGridLegend gyroState={gyroState} stickPickMode={stickPickMode} triggerPickMode={triggerPickMode} />
    </Box>
  );
};

export { ByteGrid };
