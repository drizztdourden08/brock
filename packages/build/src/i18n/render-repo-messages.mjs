/* @layer tooling-scripts @kind logic */
import { CORE_AUGMENT, CORE_I18N, DEFAULT_BASE } from './i18n.constants.mjs';
import { messageRows, renderMessagesType } from './render-messages-type.mjs';

const APP_KEYS = [
  `declare module '${CORE_AUGMENT}' {`,
  '  interface Messages {',
  `    [key: \`app:\${string}\`]: import('${CORE_I18N}').MessageValues;`,
  '  }',
  '}',
  '',
].join('\n');

/**
 * @param {import('./scan-locale-dir.mjs').LocaleFile[]} files the language files of every package
 * @returns {string} the message keys of the packages, with any app key allowed
 */
const renderRepoMessages = (files) =>
  `${renderMessagesType(messageRows(files.filter((file) => file.tag === DEFAULT_BASE)))}\n${APP_KEYS}`;

export { renderRepoMessages };
