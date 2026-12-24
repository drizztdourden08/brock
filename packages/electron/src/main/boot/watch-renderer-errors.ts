/* @layer electron-main @kind logic */
import type { WebContents } from 'electron';
import { mainI18n } from '../i18n/main-i18n';
import { bootState } from './boot-state';
import { interfaceTask } from './interface-task';
import { loadErrorOf } from './load-error-of';
import { reportBootFailure } from './report-boot-failure';

const watchRendererErrors = (webContents: WebContents): void => {
  webContents.on('console-message', (event) => {
    if (event.level !== 'error' || bootState.rendererReady || bootState.revealed) return;
    const error = loadErrorOf(event.message);
    if (error === null) return;
    reportBootFailure({ ...interfaceTask(), side: 'renderer', message: mainI18n().t('brock-main:boot.interfaceFailed', { error }), timedOut: false });
  });
};

export { watchRendererErrors };
