/* @layer electron-main @kind logic */
import { BuildProofRefusal } from './build-proof-refusal';
import { FIRST_PRINTABLE_CODE, MAX_FILE_NAME_LENGTH } from './build-proof.constants';

const hasControlCharacter = (text: string): boolean => (
  [...text].some((character) => (character.codePointAt(0) ?? 0) < FIRST_PRINTABLE_CODE)
);

const isPlainSegment = (segment: string): boolean => (
  segment !== '' && !segment.endsWith('.') && !segment.endsWith(' ')
);

// A colon covers drive letters and alternate data streams. An empty first segment covers absolute and UNC paths.
const pathSegmentsOf = (file: string): string[] => {
  if (file.length > MAX_FILE_NAME_LENGTH || file.includes(':') || hasControlCharacter(file)) {
    throw new BuildProofRefusal('a file name is not allowed');
  }
  const segments = file.split(/[\\/]/);
  if (!segments.every(isPlainSegment)) throw new BuildProofRefusal('a file name is not a plain relative path');
  return segments;
};

export { pathSegmentsOf };
