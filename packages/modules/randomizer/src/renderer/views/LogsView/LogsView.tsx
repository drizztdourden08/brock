/* @layer renderer-shell @kind component */
import { useMemo, useState } from 'react';
import { logRowsToText, useText } from '@drizztdourden08/brock-react';
import { LogPanel } from '@drizztdourden08/tessera/composites';
import { useRoomMessages } from '../../online/hooks/behavior/useRoomMessages';
import { useRandomizerLabels } from '../../hooks/behavior/useRandomizerLabels';
import { useRandomizerLog } from '../../hooks/behavior/useRandomizerLog';
import { useMaskedRows } from '../../streamer/behavior/useMaskedRows';
import { activityKindsOf } from '../activity/activity-kinds-of';
import { useActivityRules } from '../activity/behavior/useActivityRules';
import { mergeRoomRows } from '../activity/merge-room-rows';
import { useRoomSay } from './behavior/useRoomSay';
import { LOG_COUNT_LABEL, LOG_EMPTY_LABEL, SAY_PLACEHOLDER } from './LogsView.constants';

const LogsView = () => {
  const entries = useRandomizerLog();
  const messages = useRoomMessages();
  const say = useRoomSay();
  const text = useText();
  const labels = useRandomizerLabels();
  const { rules, gameRules } = useActivityRules();
  const [search, setSearch] = useState('');
  const merged = useMemo(() => mergeRoomRows(entries, messages, rules), [entries, messages, rules]);
  const rows = useMaskedRows(merged);
  const kinds = useMemo(() => activityKindsOf(gameRules, text, labels.kinds), [gameRules, text, labels.kinds]);

  return (
    <LogPanel
      rows={rows}
      kinds={kinds}
      search={search}
      onSearchChange={setSearch}
      copyText={logRowsToText}
      countLabel={text(LOG_COUNT_LABEL)}
      emptyLabel={text(LOG_EMPTY_LABEL)}
      onInput={say ?? undefined}
      inputDisabled={say === null}
      inputPlaceholder={text(SAY_PLACEHOLDER)}
    />
  );
};

export { LogsView };
