/* @layer core @kind logic */
import { KEY_ALGORITHM, UNREADABLE_KEY } from './identity.constants';

const importIdentityKey = async (key: JsonWebKey): Promise<CryptoKey> => {
  try {
    return await globalThis.crypto.subtle.importKey('jwk', key, KEY_ALGORITHM, false, ['sign']);
  } catch {
    throw new Error(UNREADABLE_KEY);
  }
};

export { importIdentityKey };
