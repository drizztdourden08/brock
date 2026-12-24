/* @layer renderer-shell @kind logic */
import type { LocaleSource, SettingsValueSource } from '@drizztdourden08/brock-react';
import { SYSTEM_PREFERENCE } from '../../i18n.constants';
import { useLocaleChoice } from '../useLocaleChoice';

const appLanguageSource = (source: LocaleSource): SettingsValueSource => ({
  get: () => useLocaleChoice.getState().app?.selection ?? SYSTEM_PREFERENCE,
  set: (_key, value) => source.set(String(value)),
  subscribe: (listener) => useLocaleChoice.subscribe(listener),
});

export { appLanguageSource };
