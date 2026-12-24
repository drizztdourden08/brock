/* @layer renderer-shell @kind logic */
import type { Layer } from '@drizztdourden08/brock-core/i18n';
import english from '../locales/en/port-kit.json';

const portKitLayer: Layer = { locale: 'en', namespace: 'port-kit', messages: english, kind: 'module' };

export { portKitLayer };
