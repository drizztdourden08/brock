/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ControllerEventKind } from '../../controller-event-log/controller-event-log.type';
import type { ControllerLogKind } from './ControllerLogs.type';

const CONTROLLER_LOG_KINDS: readonly ControllerLogKind[] = [
  { id: 'connect', label: msg('input:logs.kind.connect'), tone: 'secondary', toneMessage: true },
  { id: 'disconnect', label: msg('input:logs.kind.disconnect'), tone: 'danger', toneMessage: true },
  { id: 'hid', label: 'HID', tone: 'dim', toneMessage: true },
];

const CONTROLLER_LOG_TAGS: Readonly<Record<ControllerEventKind, Text>> = {
  connect: msg('input:logs.tag.connect'),
  disconnect: msg('input:logs.tag.disconnect'),
  hid: 'HID',
};

const CONTROLLER_LOG_COUNT_LABEL = msg('input:logs.countLabel');

const CONTROLLER_LOG_EMPTY = msg('input:logs.empty');

export { CONTROLLER_LOG_COUNT_LABEL, CONTROLLER_LOG_EMPTY, CONTROLLER_LOG_KINDS, CONTROLLER_LOG_TAGS };
