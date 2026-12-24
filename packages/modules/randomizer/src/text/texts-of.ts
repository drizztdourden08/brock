/* @layer core @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';

const textsOf = (value: Text | readonly Text[]): readonly Text[] =>
  typeof value === 'string' || 'key' in value ? [value] : value;

export { textsOf };
