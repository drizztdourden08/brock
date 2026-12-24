/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { WidgetPrefItem } from '@drizztdourden08/brock-react';
import { DEFAULT_REFRESH_HZ, DEFAULT_SECTION_IDS, REFRESH_CHOICES, SECTION_IDS } from '../game-info.constants';

const GAME_INFO_PREFS: readonly WidgetPrefItem[] = [
  {
    key: 'view',
    label: msg('game-info:prefs.view.label'),
    description: msg('game-info:prefs.view.description'),
    control: { kind: 'choice', options: [{ value: 'full', label: msg('game-info:prefs.view.full') }, { value: 'compact', label: msg('game-info:prefs.view.compact') }] },
    default: 'full',
  },
  {
    key: 'refreshHz',
    label: msg('game-info:prefs.refreshHz.label'),
    description: msg('game-info:prefs.refreshHz.description'),
    control: { kind: 'choice', options: REFRESH_CHOICES.map((hz) => ({ value: String(hz), label: `${hz} Hz` })) },
    default: String(DEFAULT_REFRESH_HZ),
  },
  { key: 'hexIds', label: msg('game-info:prefs.hexIds.label'), description: msg('game-info:prefs.hexIds.description'), default: false },
  { key: 'hideSpoilers', label: msg('game-info:prefs.hideSpoilers.label'), description: msg('game-info:prefs.hideSpoilers.description'), default: true },
  {
    key: 'sections',
    label: msg('game-info:prefs.sections.label'),
    description: msg('game-info:prefs.sections.description'),
    control: { kind: 'multi', options: SECTION_IDS.map((value) => ({ value, label: value })) },
    default: [...DEFAULT_SECTION_IDS],
  },
];

export { GAME_INFO_PREFS };
