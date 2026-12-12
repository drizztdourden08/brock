/* @layer tooling-scripts @kind logic */
const PNPM_AGENT = 'pnpm';

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {NodeJS.ProcessEnv} names pnpm, so electron-builder never picks npm
 */
const builderEnv = (env) => (env.npm_config_user_agent?.startsWith(PNPM_AGENT) ? env : { ...env, npm_config_user_agent: PNPM_AGENT });

export { builderEnv };
