/* @layer renderer-shell @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { formatDate } from '@drizztdourden08/tessera/primitives';
import type { LogRow } from '@drizztdourden08/tessera/composites';
import type { ControllerEvent } from '../../../controller-event-log/controller-event-log.type';
import { CONTROLLER_LOG_TAGS } from '../ControllerLogs.constants';

const logRowOf = (event: ControllerEvent, text: (value: Text) => string): LogRow => ({
  id: event.id,
  gutter: formatDate(event.time, 'time', { length: 'medium' }),
  tag: text(CONTROLLER_LOG_TAGS[event.kind]),
  kind: event.kind,
  message: event.text,
});

const logRowsOf = (events: readonly ControllerEvent[], text: (value: Text) => string): LogRow[] =>
  events.map((event) => logRowOf(event, text));

export { logRowsOf };
