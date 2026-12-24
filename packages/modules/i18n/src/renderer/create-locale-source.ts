/* @layer renderer-shell @kind logic */
import type { LocaleSource } from '@drizztdourden08/brock-react';
import { DEFAULT_BASE_LOCALE } from '../i18n.constants';
import { cleanPreference } from '../preference/clean-preference';
import { fallbackOf } from '../preference/fallback-of';
import { effectiveLocale } from './effective-locale';
import { i18nApi } from './i18n-api';
import { useLocaleChoice } from './useLocaleChoice';
import { WEB_LOCALES } from './web/web-locales.constants';

const current = (): string => effectiveLocale(useLocaleChoice.getState()) ?? DEFAULT_BASE_LOCALE;

const createLocaleSource = (): LocaleSource => ({
  initial: async (product) => {
    WEB_LOCALES.fallback = fallbackOf(product.moduleOptions?.i18n);
    useLocaleChoice.getState().setApp(await i18nApi().get());
    return current();
  },
  set: async (preference) => {
    const state = await i18nApi().set(cleanPreference(preference));
    useLocaleChoice.getState().setApp(state);
  },
  subscribe: (listener) => i18nApi().onChanged((state) => {
    useLocaleChoice.getState().setApp(state);
    listener(current());
  }),
});

export { createLocaleSource };
