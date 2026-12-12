/* @layer tooling-scripts @kind test */
import { describe, expect, it } from 'vitest';
import { builderEnv } from '../src/packaging/builder-env.mjs';

describe('K1 brock package runs electron-builder as pnpm', { tags: ['critical'] }, () => {
  it('names pnpm when the command ran with no package manager or under npm', () => {
    expect(builderEnv({ PATH: 'x' })).toEqual({ PATH: 'x', npm_config_user_agent: 'pnpm' });
    expect(builderEnv({ npm_config_user_agent: 'npm/10.9.0 node/v24.19.0' }).npm_config_user_agent).toBe('pnpm');
  });

  it('keeps the agent pnpm already set', () => {
    const env = { npm_config_user_agent: 'pnpm/10.17.0 npm/? node/v24.19.0 win32 x64' };
    expect(builderEnv(env)).toBe(env);
  });
});
