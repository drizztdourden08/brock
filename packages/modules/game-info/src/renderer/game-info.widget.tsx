/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { createElement } from 'react';
import type { WidgetDef } from '@drizztdourden08/brock-react';
import { GAME_INFO_WIDGET_ID } from '../game-info.constants';
import english from '../locales/en/game-info.json';
import { GAME_INFO_PREFS } from '../settings/game-info-prefs.constants';
import { GameInfoWidget } from '../views/GameInfoWidget';

const gameInfoWidget: WidgetDef = {
  id: GAME_INFO_WIDGET_ID,
  label: english['widget.title'],
  labelText: msg('game-info:widget.title'),
  icon: 'info',
  defaultVisibility: 'always',
  defaultSide: 'right',
  defaultDockedSize: 320,
  defaultFloatingSize: { width: 420, height: 520 },
  popOut: true,
  prefs: GAME_INFO_PREFS,
  render: () => createElement(GameInfoWidget),
};

export { gameInfoWidget };
