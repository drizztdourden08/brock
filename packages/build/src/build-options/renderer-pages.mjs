/* @layer tooling-scripts @kind logic */
import { existsSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';
import { BROCK_PAGES } from './build-options.constants.mjs';

const problemOf = (file, inSrc) => {
  if (inSrc.startsWith('../') || isAbsolute(inSrc)) return 'is outside src';
  if (!inSrc.endsWith('.html')) return 'is not an .html file';
  if (BROCK_PAGES.includes(inSrc)) return 'is a page Brock already builds';
  return existsSync(file) ? null : 'does not exist';
};

const pageEntry = (rootDir, page) => {
  const file = resolve(rootDir, page);
  const inSrc = relative(resolve(rootDir, 'src'), file).replaceAll('\\', '/');
  const problem = problemOf(file, inSrc);
  if (problem) throw new Error(`brock.config.ts build.pages: "${page}" ${problem}.`);
  return [inSrc.slice(0, -'.html'.length), file];
};

/**
 * @param {string} rootDir the app root
 * @param {unknown} pages build.pages of brock.config.ts
 * @returns {Record<string, string>} the extra renderer inputs, by path in src
 */
const rendererPages = (rootDir, pages) => {
  if (pages === undefined || pages === null) return {};
  if (!Array.isArray(pages) || !pages.every((page) => typeof page === 'string' && page.trim())) {
    throw new Error('brock.config.ts build.pages takes a list of HTML files, relative to the app folder, such as src/stream/index.html.');
  }
  return Object.fromEntries(pages.map((page) => pageEntry(rootDir, page)));
};

export { rendererPages };
