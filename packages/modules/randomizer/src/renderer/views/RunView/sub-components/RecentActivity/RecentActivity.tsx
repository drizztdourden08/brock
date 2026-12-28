/* @layer renderer-shell @kind component */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { Button, Text } from '@drizztdourden08/tessera/primitives';
import { LogPanel } from '@drizztdourden08/tessera/composites';
import { useRandomizerLabels } from '../../../../hooks/behavior/useRandomizerLabels';
import { useRandomizerLog } from '../../../../hooks/behavior/useRandomizerLog';
import { useRoomMessages } from '../../../../online/hooks/behavior/useRoomMessages';
import { useMaskedRows } from '../../../../streamer/behavior/useMaskedRows';
import { activityKindsOf } from '../../../activity/activity-kinds-of';
import { useActivityRules } from '../../../activity/behavior/useActivityRules';
import { recentActivityOf } from '../../../activity/recent-activity';
import { RECENT_HEIGHT } from '../../../activity/recent-activity.constants';
import { DashboardCard } from '../../../dashboard/DashboardCard';
import { RUN_SPANS } from '../../RunView.constants';
import { ACTIVITY_TITLE, NOTHING_YET, OPEN_LOG_LABEL } from './RecentActivity.constants';
import type { RecentActivityProps } from './RecentActivity.type';

const RecentActivity = ({ open }: RecentActivityProps) => {
  const text = useText();
  const labels = useRandomizerLabels();
  const entries = useRandomizerLog();
  const messages = useRoomMessages();
  const { rules, gameRules } = useActivityRules();
  const recent = useMemo(() => recentActivityOf(entries, messages, rules), [entries, messages, rules]);
  const rows = useMaskedRows(recent);
  const kinds = useMemo(() => activityKindsOf(gameRules, text, labels.kinds), [gameRules, text, labels.kinds]);
  const openLog = <Button variant="secondary" size="sm" onClick={() => open('logs')}>{text(OPEN_LOG_LABEL)}</Button>;

  return (
    <DashboardCard span={RUN_SPANS.activity} title={text(labels.events ?? ACTIVITY_TITLE)} actions={openLog}>
      {rows.length === 0
        ? <Text variant="caption">{text(NOTHING_YET)}</Text>
        : <LogPanel rows={rows} kinds={kinds} toolbar={false} height={RECENT_HEIGHT} />}
    </DashboardCard>
  );
};

export { RecentActivity };
