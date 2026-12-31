/* @layer electron-main @kind constants */
const SHA256_HEX = /^[0-9a-f]{64}$/i;
const DOWNLOAD_MISMATCH = 'The download does not match the published item.';
const DOWNLOAD_TOO_LARGE = 'The download is larger than the published item.';
const GRANT_UNREADABLE = 'The catalogue answered with a download it did not describe.';

export { SHA256_HEX, DOWNLOAD_MISMATCH, DOWNLOAD_TOO_LARGE, GRANT_UNREADABLE };
