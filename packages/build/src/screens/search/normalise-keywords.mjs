/* @layer tooling-scripts @kind logic */
const EDGE_PUNCTUATION = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;

/** @param {string} text */
const fold = (text) => text.normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase();

/** @param {unknown} item @returns {item is { key: string }} */
const isMessage = (item) => item !== null && typeof item === 'object' && 'key' in item && typeof item.key === 'string' && item.key !== '';

/** @param {unknown[]} list @returns {string[]} folded words, each once */
const foldWords = (list) => {
  const words = list.filter((item) => typeof item === 'string').flatMap((item) => fold(item).split(/[\s,;/|]+/));
  return [...new Set(words.map((word) => word.replace(EDGE_PUNCTUATION, '')).filter((word) => word !== ''))];
};

/**
 * @param {unknown} value a word or { key }, or a list of them
 * @returns {(string | { key: string })[]} folded words, then keys
 */
const normaliseKeywords = (value) => {
  const list = Array.isArray(value) ? value : [value];
  const keys = new Set(list.filter(isMessage).map((item) => item.key));
  return [...foldWords(list), ...[...keys].map((key) => ({ key }))];
};

export { isMessage, normaliseKeywords };
