/* @layer electron-main @kind logic */
import type { BrowserWindow } from 'electron';
import type { FailLoadArgs } from './boot-state.type';
import { mainI18n } from '../i18n/main-i18n';
import { armWatchdog } from './arm-watchdog';
import { bootEvents } from './boot-events';
import { bootState } from './boot-state';
import { interfaceTask } from './interface-task';
import { ABORTED_LOAD } from './reveal.constants';
import { rendererHeartbeat } from './renderer-heartbeat';
import { reloadSilentWindow } from './reload-silent-window';
import { reportBootFailure } from './report-boot-failure';
import { watchRendererErrors } from './watch-renderer-errors';

const attachAppWindow = (win: BrowserWindow, present: () => void): void => {
  bootState.app = win;
  bootState.present = present;
  bootState.renderer = null;
  bootState.rendererReady = false;
  bootState.revealed = false;
  win.once('show', () => { bootState.timeline.appShownAt ??= Date.now(); });
  win.once('closed', () => { if (bootState.app === win) bootState.app = null; });
  const { webContents } = win;
  webContents.on('render-process-gone', (_event, details) => {
    reportBootFailure({ ...interfaceTask(), side: 'renderer', message: mainI18n().t('brock-main:boot.processGone', { reason: details.reason }), timedOut: false });
  });
  webContents.on('did-fail-load', (...[, code, description, url, isMainFrame]: FailLoadArgs) => {
    if (!isMainFrame || code === ABORTED_LOAD) return;
    reportBootFailure({ ...interfaceTask(), side: 'renderer', message: mainI18n().t('brock-main:boot.notLoaded', { url, description, code: String(code) }), timedOut: false });
  });
  watchRendererErrors(webContents);
  webContents.on('did-start-loading', rendererHeartbeat);
  webContents.on('dom-ready', rendererHeartbeat);
  webContents.on('did-finish-load', rendererHeartbeat);
  webContents.once('did-finish-load', () => reloadSilentWindow(win));
  armWatchdog();
  bootEvents.emit('window', win);
};

export { attachAppWindow };
