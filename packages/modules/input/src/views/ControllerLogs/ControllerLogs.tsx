/* @layer renderer-shell @kind component */
import { useMemo, useState } from 'react';
import { logRowsToText, useText } from '@drizztdourden08/brock-react';
import { LogPanel } from '@drizztdourden08/tessera/composites';
import { useControllerEventLog } from '../../controller-event-log/useControllerEventLog';
import { logRowsOf } from './behavior/log-rows';
import { CONTROLLER_LOG_COUNT_LABEL, CONTROLLER_LOG_EMPTY, CONTROLLER_LOG_KINDS } from './ControllerLogs.constants';

const ControllerLogs = () => {
  const text = useText();
  const events = useControllerEventLog();
  const [search, setSearch] = useState('');
  const rows = useMemo(() => logRowsOf(events, text), [events, text]);
  const kinds = useMemo(() => CONTROLLER_LOG_KINDS.map((kind) => ({ ...kind, label: text(kind.label) })), [text]);

  return (
    <LogPanel
      rows={rows}
      kinds={kinds}
      search={search}
      onSearchChange={setSearch}
      copyText={logRowsToText}
      countLabel={text(CONTROLLER_LOG_COUNT_LABEL)}
      emptyLabel={text(CONTROLLER_LOG_EMPTY)}
    />
  );
};

export { ControllerLogs };
