/* @layer core @kind logic */
import { bytesToBase64 } from '../../crypto/bytes-to-base64';

const base64Url = (bytes: Uint8Array): string =>
  bytesToBase64(bytes).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');

export { base64Url };
