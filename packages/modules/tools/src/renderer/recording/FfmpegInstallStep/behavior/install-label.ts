/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const installLabel = (installing: boolean, error: string | null): Text => {
  if (installing) return msg('tools:install.fetching');
  return error === null ? msg('tools:install.get') : msg('tools:install.retry');
};

export { installLabel };
