/* @layer tooling-scripts @kind logic */
import { ATTEST_BUNDLE_SUFFIX, ATTEST_FILE_SLOTS, ATTEST_LIST_NAME } from './workflow-steps.constants.mjs';

const NODE_SHELL = 'node {0}';

const HEAD = [
  "const { appendFileSync, copyFileSync, globSync, readFileSync, statSync, writeFileSync } = require('node:fs');",
  "const { join, sep } = require('node:path');",
  `const SUFFIX = ${JSON.stringify(ATTEST_BUNDLE_SUFFIX)};`,
  `const LIST = join(process.env.RUNNER_TEMP ?? '.', ${JSON.stringify(ATTEST_LIST_NAME)});`,
  'const matches = () => {',
  '  const found = [];',
  "  for (const pattern of (process.env.ATTEST_PATHS ?? '').split('\\n').filter(Boolean)) {",
  '    for (const hit of globSync(pattern).sort()) {',
  "      const file = hit.split(sep).join('/');",
  '      if (!file.endsWith(SUFFIX) && !found.includes(file) && statSync(file).isFile()) found.push(file);',
  '    }',
  '  }',
  '  return found;',
  '};',
];

const BUNDLE_SCRIPT = [...HEAD, 'for (const file of matches()) copyFileSync(process.env.BUNDLE_PATH, file + SUFFIX);'].join('\n');

const LIST_SCRIPT = [
  ...HEAD,
  'const files = matches();',
  "const stop = (message) => { console.log('::error::' + message); process.exit(1); };",
  "if (files.length === 0) stop('No file matches workflows.attest.paths.');",
  `if (files.length > ${ATTEST_FILE_SLOTS}) stop('workflows.attest.perFile attests up to ${ATTEST_FILE_SLOTS} files, and ' + files.length + ' match.');`,
  "writeFileSync(LIST, files.map((file) => file + '\\n').join(''));",
  "appendFileSync(process.env.GITHUB_OUTPUT, files.map((file, at) => 'file-' + (at + 1) + '=' + file + '\\n').join(''));",
].join('\n');

const SLOT_BUNDLE_SCRIPT = [
  ...HEAD,
  "const listed = readFileSync(LIST, 'utf8').split('\\n').filter(Boolean);",
  "listed.forEach((file, at) => copyFileSync(process.env['BUNDLE_' + (at + 1)], file + SUFFIX));",
].join('\n');

export { BUNDLE_SCRIPT, LIST_SCRIPT, NODE_SHELL, SLOT_BUNDLE_SCRIPT };
