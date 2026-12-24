/* @layer electron-main @kind logic */
import { app } from 'electron';
import { offeredLocales } from '@drizztdourden08/brock-electron/main';
import { DEFAULT_BASE_LOCALE } from '../i18n.constants';
import type { I18nFallback, I18nState } from '../i18n.type';
import { buildState } from '../preference/build-state';

const stateFor = (preference: string | null, fallback: I18nFallback): I18nState => {
  const offered = offeredLocales();
  return buildState({
    preference,
    fallback,
    systemTags: app.getPreferredSystemLanguages(),
    offered,
    base: offered[0] ?? DEFAULT_BASE_LOCALE,
  });
};

export { stateFor };
