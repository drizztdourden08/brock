/* @layer core @kind logic */
import { KEY_ALGORITHM } from './identity.constants';
import type { LobbyIdentityStore } from './lobby-identity.type';

const generateIdentityKey = async (store: LobbyIdentityStore): Promise<JsonWebKey> => {
  const pair = await globalThis.crypto.subtle.generateKey(KEY_ALGORITHM, true, ['sign', 'verify']) as CryptoKeyPair;
  const key = await globalThis.crypto.subtle.exportKey('jwk', pair.privateKey);
  await store.write(key);
  return key;
};

export { generateIdentityKey };
