/* @layer renderer-shell @kind logic */
import type { Layer } from '@drizztdourden08/brock-core/i18n';
import english from '../locales/en/game-info.json';

const gameInfoLayer: Layer = { locale: 'en', namespace: 'game-info', messages: english, kind: 'module' };

export { gameInfoLayer };
