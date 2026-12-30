/* @layer electron-main @kind logic */
import type { FileFilter } from 'electron';
import { mainI18n } from '../i18n/main-i18n';

const anyFileFilter = (): FileFilter => ({ name: mainI18n().t('brock-main:dialog.filter.all'), extensions: ['*'] });

export { anyFileFilter };
