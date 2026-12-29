/* @layer electron-main @kind constants */
const MAX_RANGES = 16;

const MAX_RANGE_BYTES = 1_048_576;

const MAX_TOTAL_BYTES = MAX_RANGES * MAX_RANGE_BYTES;

const MAX_FILE_NAME_LENGTH = 256;

const FIRST_PRINTABLE_CODE = 32;

const PROGRAM_FOLDERS: readonly string[] = ['resources', 'locales', 'frameworks', 'macos'];

const PROGRAM_EXTENSIONS: readonly string[] = ['.asar', '.bin', '.dat', '.dll', '.dylib', '.exe', '.node', '.pak', '.so'];

export {
  FIRST_PRINTABLE_CODE, MAX_FILE_NAME_LENGTH, MAX_RANGE_BYTES, MAX_RANGES, MAX_TOTAL_BYTES, PROGRAM_EXTENSIONS, PROGRAM_FOLDERS,
};
