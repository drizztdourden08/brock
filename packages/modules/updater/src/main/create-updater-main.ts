/* @layer electron-main @kind logic */
import { registerOsIntegration, unregisterOsIntegration } from '@drizztdourden08/brock-electron/main';
import type { MainModule } from '@drizztdourden08/brock-electron/main';
import type { UpdaterMain, UpdaterOptions } from './updater-main.type';
import { createUpdater } from './create-updater';
import { registerUpdaterHandlers } from './handlers';
import { runVelopackHooks } from './run-velopack-hooks';
import { updatesOff } from './updates-off';
import { withOsIntegration } from './with-os-integration';
import { DATA_DIR, FIRST_CHECK_DELAY_MS, MODULE_ID } from './updater-main.constants';

const createUpdaterMain = (options: UpdaterOptions = {}): MainModule => {
  const { hooks = {}, firstCheckDelayMs = FIRST_CHECK_DELAY_MS, installSize = true, offWhenEnv } = options;
  const off = updatesOff(process.env, offWhenEnv);
  let updater: UpdaterMain | null = null;
  let sizeTimer: ReturnType<typeof setTimeout> | null = null;

  return {
    id: MODULE_ID,
    dataDirs: [DATA_DIR],
    onBoot: (product) => runVelopackHooks(withOsIntegration(product, hooks, { register: registerOsIntegration, unregister: unregisterOsIntegration }), { autoApply: !off }),
    register: async (ctx) => {
      updater = await createUpdater(ctx, options, off);
      registerUpdaterHandlers(ctx, updater);
    },
    onWindow: (_win, ctx) => {
      if (ctx.flags.isHeadlessLaunch()) return;
      updater?.scheduleFirstCheck(firstCheckDelayMs);
      if (installSize && !sizeTimer) sizeTimer = setTimeout(() => { void updater?.publishInstallSize().catch(() => undefined); }, firstCheckDelayMs);
    },
    onWillQuit: () => {
      if (sizeTimer) clearTimeout(sizeTimer);
      updater?.dispose();
    },
  };
};

export { createUpdaterMain };
