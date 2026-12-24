/* @layer electron-main @kind logic */
import { dialog } from 'electron';
import { getMainWindow } from '@drizztdourden08/brock-electron/main';
import { FOLDER_DIALOG } from './save-files.constants';

const pickFolder = async (title: string | undefined): Promise<string | null> => {
  const options = title === undefined ? FOLDER_DIALOG : { ...FOLDER_DIALOG, title };
  const mainWindow = getMainWindow();
  const result = mainWindow
    ? await dialog.showOpenDialog(mainWindow, options)
    : await dialog.showOpenDialog(options);
  return result.canceled ? null : (result.filePaths[0] ?? null);
};

export { pickFolder };
