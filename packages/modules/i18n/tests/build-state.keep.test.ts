/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import type { I18nFallback } from '../src/i18n.type';
import { buildState } from '../src/preference/build-state';
import { effectiveLocale } from '../src/renderer/effective-locale';

const state = (preference: string | null, fallback: I18nFallback) =>
  buildState({ preference, fallback, systemTags: ['fr-CA'], offered: ['en', 'fr', 'de'], base: 'en' });

describe('K1 buildState', { tags: ['critical'] }, () => {
  it('resolves no choice through the system by default and through the base when asked', () => {
    expect(state(null, 'system')).toMatchObject({ locale: 'fr', selection: 'system', preference: null });
    expect(state(null, 'base')).toMatchObject({ locale: 'en', selection: 'en', preference: null });
  });

  it('follows the system when the system is chosen, whatever the fallback', () => {
    expect(state('system', 'system')).toMatchObject({ locale: 'fr', selection: 'system' });
    expect(state('system', 'base')).toMatchObject({ locale: 'fr', selection: 'system' });
  });

  it('keeps a chosen tag', () => {
    expect(state('de', 'system')).toMatchObject({ locale: 'de', selection: 'de' });
    expect(state('de', 'base')).toMatchObject({ locale: 'de', selection: 'de' });
  });

  it('lets a profile override the app and follows the app otherwise', () => {
    const app = state(null, 'base');
    expect(effectiveLocale({ app, profile: 'de' })).toBe('de');
    expect(effectiveLocale({ app, profile: null })).toBe('en');
  });
});
