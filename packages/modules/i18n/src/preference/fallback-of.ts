/* @layer core @kind logic */
import { DEFAULT_FALLBACK } from '../i18n.constants';
import type { I18nFallback, I18nModuleOptions } from '../i18n.type';

const fallbackOf = (options: I18nModuleOptions | undefined): I18nFallback => options?.fallback ?? DEFAULT_FALLBACK;

export { fallbackOf };
