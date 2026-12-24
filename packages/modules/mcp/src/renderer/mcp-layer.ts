/* @layer renderer-shell @kind logic */
import type { Layer } from '@drizztdourden08/brock-core/i18n';
import english from '../locales/en/mcp.json';

const mcpLayer: Layer = { locale: 'en', namespace: 'mcp', messages: english, kind: 'module' };

export { mcpLayer };
