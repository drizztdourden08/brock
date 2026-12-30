/* @layer electron-main @kind logic */
import { dialog } from 'electron';
import type { BrowserWindow, FileFilter, OpenDialogOptions } from 'electron';
import { join } from 'path';
import type { DataExportFormat } from '@drizztdourden08/brock-core/platform';
import { mainI18n } from '../i18n/main-i18n';

const exportName = (appId: string): string => `${appId}-data-${new Date().toISOString().slice(0, 10)}`;

const zipFilters = (): FileFilter[] => [{ name: mainI18n().t('brock-main:storage.filter.zip'), extensions: ['zip'] }];

const openPath = async (win: BrowserWindow | null, options: OpenDialogOptions): Promise<string | null> => {
  const result = win ? await dialog.showOpenDialog(win, options) : await dialog.showOpenDialog(options);
  return result.canceled ? null : result.filePaths[0] ?? null;
};

const pickTransferPath = async (win: BrowserWindow | null, appId: string, format: DataExportFormat, direction: 'export' | 'import'): Promise<string | null> => {
  if (direction === 'import') {
    return openPath(win, format === 'zip' ? { filters: zipFilters(), properties: ['openFile'] } : { properties: ['openDirectory'] });
  }
  if (format === 'folder') {
    const parent = await openPath(win, { title: mainI18n().t('brock-main:storage.export.pickFolder'), properties: ['openDirectory', 'createDirectory'] });
    return parent === null ? null : join(parent, exportName(appId));
  }
  const options = { defaultPath: `${exportName(appId)}.zip`, filters: zipFilters() };
  const result = win ? await dialog.showSaveDialog(win, options) : await dialog.showSaveDialog(options);
  return result.canceled || !result.filePath ? null : result.filePath;
};

export { pickTransferPath };
