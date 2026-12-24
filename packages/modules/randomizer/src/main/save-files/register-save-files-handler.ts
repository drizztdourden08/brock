/* @layer electron-main @kind logic */
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { saveArchipelagoFiles } from './save-archipelago-files';

const registerSaveFilesHandler = ({ handle, i18n }: Pick<MainContext, 'handle' | 'i18n'>): void => {
  handle('randomizer:archipelago:save-files', (_event, request) => saveArchipelagoFiles({ ...request, title: request.title ?? i18n.t('randomizer:files.dialog-title') }));
};

export { registerSaveFilesHandler };
