/* @layer core @kind logic */
import { negotiateLocale } from '@drizztdourden08/brock-core/i18n';
import { SYSTEM_PREFERENCE } from '../i18n.constants';
import type { I18nState } from '../i18n.type';
import type { StateInput } from './preference.type';

const buildState = ({ preference, systemTags, offered, base, fallback }: StateInput): I18nState => {
  const system = negotiateLocale(systemTags, offered, base);
  const unchosen = fallback === 'base' ? base : system;
  const selection = preference ?? (fallback === 'base' ? base : SYSTEM_PREFERENCE);
  const locale = selection === SYSTEM_PREFERENCE ? system : negotiateLocale([selection], offered, unchosen);
  return { locale, preference, selection, system, offered };
};

export { buildState };
