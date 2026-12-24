/* @layer core @kind types */
import type { I18nFallback } from '../i18n.type';

type StateInput = {
  readonly preference: string | null;
  readonly systemTags: readonly string[];
  readonly offered: readonly string[];
  readonly base: string;
  readonly fallback: I18nFallback;
};

export type { StateInput };
