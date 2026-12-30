/* @layer renderer-shell @kind logic */
import { NEXT_SUFFIX, PART_SUFFIX } from './capacitor.constants';
import type { FsEntry } from './capacitor-plugins.type';

const shownNames = (entries: FsEntry[]): string[] => [...new Set(entries
  .filter(({ name }) => !name.endsWith(PART_SUFFIX))
  .map(({ name }) => (name.endsWith(NEXT_SUFFIX) ? name.slice(0, -NEXT_SUFFIX.length) : name)))];

export { shownNames };
