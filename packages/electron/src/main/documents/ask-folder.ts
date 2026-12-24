/* @layer electron-main @kind logic */
import { mainI18n } from '../i18n/main-i18n';
import type { FolderQuestion } from './ask-folder.type';

const askFolder = async ({ ctx, folder, answer, optedIn }: FolderQuestion): Promise<boolean> => {
  if (answer !== null) return answer === 'grant';
  return ctx.dialogs.confirm({
    title: mainI18n().t('brock-main:folder.title'),
    message: mainI18n().t('brock-main:folder.question', { name: ctx.product.name, folder }),
    confirmLabel: mainI18n().t('brock-main:folder.allow'),
    cancelLabel: mainI18n().t('brock-main:folder.deny'),
    showOnAutomation: optedIn,
  });
};

export { askFolder };
