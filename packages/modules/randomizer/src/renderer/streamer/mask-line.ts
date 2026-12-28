/* @layer renderer-shell @kind logic */
import { SECRET_PATTERNS } from './streamer-mode.constants';

const wholeWord = (secret: string): RegExp => {
  const literal = secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![\\p{L}\\p{N}])${literal}(?![\\p{L}\\p{N}])`, 'giu');
};

const maskLine = (line: string, secrets: readonly string[], placeholder: string): string =>
  [...SECRET_PATTERNS, ...secrets.map(wholeWord)].reduce((out, pattern) => out.replace(pattern, () => placeholder), line);

export { maskLine };
