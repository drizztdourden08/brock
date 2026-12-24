/* @layer tooling-scripts @kind logic */
import { messageArgs } from '../message-args.mjs';

const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

const paramsOf = ({ strings, params }, key) => {
  const [group, name, ...rest] = key.split('.');
  if (!Object.hasOwn(strings, group) || !Object.hasOwn(strings[group], name ?? '')) return null;
  const value = strings[group][name];
  if (isRecord(value)) return rest.length === 1 && Object.hasOwn(value, rest[0]) ? [] : null;
  return rest.length ? null : params[group]?.[name] ?? [];
};

const placeholdersOf = (text) => {
  try {
    return [...messageArgs(text).args.keys()];
  } catch {
    return [];
  }
};

const keyProblems = (tessera, path, [key, text]) => {
  const names = paramsOf(tessera, key);
  if (!names) return [`${path}: "${key}" names a group or string Tessera does not have`];
  const expected = names.length ? names.map((name) => `{${name}}`).join(', ') : 'no placeholder';
  return placeholdersOf(text).filter((name) => !names.includes(name))
    .map((name) => `${path}: "${key}" uses {${name}}; Tessera fills ${expected}`);
};

/**
 * @param {import('../scan-locale-dir.mjs').LocaleFile[]} files tessera namespace files
 * @param {Awaited<ReturnType<typeof import('./load-tessera-strings.mjs').loadTesseraStrings>>} tessera installed strings
 * @returns {string[]} unknown keys and wrong placeholders
 */
const tesseraProblems = (files, tessera) => files.flatMap((file) => Object.entries(file.messages)
  .flatMap((entry) => keyProblems(tessera, file.path, entry)));

export { tesseraProblems };
