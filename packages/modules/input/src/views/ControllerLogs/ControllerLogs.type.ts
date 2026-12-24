/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { LogKindDef } from '@drizztdourden08/tessera/composites';

type ControllerLogKind = Omit<LogKindDef, 'label'> & { label: Text };

export type { ControllerLogKind };
