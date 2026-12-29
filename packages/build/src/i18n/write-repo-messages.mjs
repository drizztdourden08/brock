/* @layer tooling-scripts @kind logic */
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { LOCALES_DIR, MESSAGES_TYPE_OUTPUT } from './i18n.constants.mjs';
import { renderRepoMessages } from './render-repo-messages.mjs';
import { scanLocaleDir } from './scan-locale-dir.mjs';

const PACKAGES = join(import.meta.dirname, '..', '..', '..');
const OUTPUT = join(PACKAGES, 'react', MESSAGES_TYPE_OUTPUT);

const foldersIn = (dir) => readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => join(dir, entry.name));

const files = [...foldersIn(PACKAGES), ...foldersIn(join(PACKAGES, 'modules'))]
  .flatMap((dir) => scanLocaleDir(join(dir, LOCALES_DIR), LOCALES_DIR).files);

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, renderRepoMessages(files));
