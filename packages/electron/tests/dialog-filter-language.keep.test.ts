/* @layer electron-main @kind test */
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { createI18n } from '@drizztdourden08/brock-core/i18n';
import type { Layer } from '@drizztdourden08/brock-core/i18n';
import { toDialogOptions } from '../src/main/documents/to-dialog-options';
import { dialogHandlers } from '../src/main/handlers/dialog-handlers';
import { brockMainLayer } from '../src/main/i18n/brock-main-layer';
import { installMainI18n } from '../src/main/i18n/install-main-i18n';
import { pickTransferPath } from '../src/main/storage/pick-transfer-path';
import type { MainContext } from '../src/main/types/main-context.type';
import { electronDialogMock } from './electron-dialog-mock';

vi.mock('electron', async () => (await import('./electron-dialog-mock')).electronDialogMock);

type Handler = (event: unknown, ...args: unknown[]) => unknown;

const fr: Layer = {
  locale: 'fr',
  namespace: 'brock-main',
  messages: { 'dialog.filter.all': 'Tous les fichiers', 'dialog.filter.files': 'Fichiers', 'storage.filter.zip': 'Archive zip' },
};

const { showOpenDialog, showSaveDialog } = electronDialogMock.dialog;

beforeAll(async () => {
  const i18n = createI18n({ base: 'en', layers: [brockMainLayer], load: () => Promise.resolve([fr]) });
  installMainI18n(i18n, ['en', 'fr']);
  await i18n.setLocale('fr');
  showOpenDialog.mockResolvedValue({ canceled: true, filePaths: [] });
  showSaveDialog.mockResolvedValue({ canceled: true });
});

describe('I2 dialog filters follow the locale', { tags: ['standard'] }, () => {
  it('names the filter of a document dialog that sets none', () => {
    expect(toDialogOptions(undefined).filters).toEqual([{ name: 'Tous les fichiers', extensions: ['*'] }]);
  });

  it('keeps the name an app gives its own filter', () => {
    expect(toDialogOptions({ filters: [{ name: 'Images', extensions: ['.png'] }] }).filters).toEqual([{ name: 'Images', extensions: ['png'] }]);
  });

  it('names both filters of the file picker', async () => {
    const handlers = new Map<string, Handler>();
    const handle = ((channel: string, fn: Handler) => handlers.set(channel, fn)) as MainContext['handle'];
    dialogHandlers.register({ handle, window: () => ({}) } as Partial<MainContext> as MainContext);
    await handlers.get('dialog:pickFile')?.({}, ['sfc']);
    expect(showOpenDialog.mock.lastCall?.[1]).toMatchObject({ filters: [{ name: 'Fichiers', extensions: ['sfc'] }, { name: 'Tous les fichiers', extensions: ['*'] }] });
  });

  it('names the zip filter of a data export', async () => {
    await pickTransferPath(null, 'demo', 'zip', 'export');
    expect(showSaveDialog.mock.lastCall?.[0]).toMatchObject({ filters: [{ name: 'Archive zip', extensions: ['zip'] }] });
  });
});
