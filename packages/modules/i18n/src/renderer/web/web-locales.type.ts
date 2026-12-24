/* @layer renderer-shell @kind types */
import type { I18nFallback } from '../../i18n.type';

type WebLocales = { base: string; tags: readonly string[]; fallback: I18nFallback };

export type { WebLocales };
