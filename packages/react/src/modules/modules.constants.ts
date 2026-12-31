/* @layer renderer-shell @kind constants */
import type { ModuleProblem } from './module-problem.type';
import type { RendererModule } from './renderer-module.type';

const NO_PROBLEMS: readonly ModuleProblem[] = [];
const START_ONLY_PARTS = ['Provider', 'ports', 'bootTasks', 'messages', 'i18n', 'profileHooks', 'logChannels'] as const satisfies readonly (keyof RendererModule)[];

export { NO_PROBLEMS, START_ONLY_PARTS };
