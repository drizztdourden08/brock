/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import type { I18nFallback } from '../src/i18n.type';
import { buildState } from '../src/preference/build-state';
import { effectiveLocale } from '../src/renderer/effective-locale';

const state = (preference: string | null, fallback: I18nFallback) =>
  buildState({ preference, fallback, systemTags: ['fr-CA'], offered: ['en', 'fr', 'de'], base: 'en' });

describe.each([
  { fallback: 'system', locale: 'fr', selection: 'system' },
  { fallback: 'base', locale: 'en', selection: 'en' },
] as const)('buildState with fallback $fallback', { tags: ['critical'] }, ({ fallback, locale, selection }) => {
  it('resolves no choice through the fallback', () => {
    expect(state(null, fallback)).toMatchObject({ locale, selection, preference: null });
  });

  it('follows the system when the system is chosen', () => {
    expect(state('system', fallback)).toMatchObject({ locale: 'fr', selection: 'system' });
  });

  it('keeps a chosen tag', () => {
    expect(state('de', fallback)).toMatchObject({ locale: 'de', selection: 'de' });
  });

  it('lets a profile override the app and follows the app otherwise', () => {
    const app = state(null, fallback);
    expect(effectiveLocale({ app, profile: 'de' })).toBe('de');
    expect(effectiveLocale({ app, profile: null })).toBe(locale);
  });
});
