/* @layer electron-main @kind logic */
import { BuildProofRefusal } from './build-proof-refusal';
import { FIRST_PRINTABLE_CODE, MAX_FILE_NAME_LENGTH } from './build-proof.constants';

const hasControlCharacter = (text: string): boolean => (
  [...text].some((character) => (character.codePointAt(0) ?? 0) < FIRST_PRINTABLE_CODE)
);

const isPlainSegment = (segment: string): boolean => (
  segment !== '' && !segment.endsWith('.') && !segment.endsWith(' ')
);

const namesDriveOrStream = (file: string): boolean => file.includes(':');

const pathSegmentsOf = (file: string): string[] => {
  if (file.length > MAX_FILE_NAME_LENGTH || namesDriveOrStream(file) || hasControlCharacter(file)) {
    throw new BuildProofRefusal('a file name is not allowed');
  }
  const segments = file.split(/[\\/]/);
  if (!segments.every(isPlainSegment)) throw new BuildProofRefusal('a file name is not a plain relative path');
  return segments;
};

export { pathSegmentsOf };
