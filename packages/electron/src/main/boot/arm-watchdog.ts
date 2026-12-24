/* @layer electron-main @kind logic */
import { logBoot } from '../bootstrap/boot-timing';
import { mainI18n } from '../i18n/main-i18n';
import { bootState } from './boot-state';
import { interfaceTask } from './interface-task';
import { reportBootFailure } from './report-boot-failure';

const armWatchdog = (): void => {
  const wasArmed = bootState.watchdog !== null;
  if (bootState.watchdog) clearTimeout(bootState.watchdog);
  bootState.watchdog = null;
  if (!bootState.app || bootState.rendererReady || bootState.failure || bootState.revealed) {
    if (wasArmed) logBoot('watchdog cleared');
    return;
  }
  if (!wasArmed) logBoot(`watchdog armed (${bootState.watchdogMs}ms)`);
  const seconds = Math.round(bootState.watchdogMs / 1000);
  bootState.watchdog = setTimeout(() => {
    logBoot('watchdog fired');
    reportBootFailure({ ...interfaceTask(), side: 'renderer', message: mainI18n().t('brock-main:boot.stuck', { seconds: String(seconds) }), timedOut: true, watchdog: true });
  }, bootState.watchdogMs);
};

export { armWatchdog };
