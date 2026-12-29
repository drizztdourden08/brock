/* @layer core @kind logic */
import { base64Url } from './base64-url';
import { generateIdentityKey } from './generate-identity-key';
import { KEY_ALGORITHM, UNREADABLE_KEY } from './identity.constants';
import { importIdentityKey } from './import-identity-key';
import type { LobbyIdentity, LobbyIdentityStore } from './lobby-identity.type';

const createLobbyIdentity = async (store: LobbyIdentityStore): Promise<LobbyIdentity> => {
  const key = await store.read() ?? await generateIdentityKey(store);
  const { x: publicKey } = key;
  if (publicKey === undefined) throw new Error(UNREADABLE_KEY);
  const signingKey = await importIdentityKey(key);
  return {
    publicKey,
    sign: async (text) => {
      const data = new TextEncoder().encode(text);
      const signature = await globalThis.crypto.subtle.sign(KEY_ALGORITHM, signingKey, data);
      return base64Url(new Uint8Array(signature));
    },
  };
};

export { createLobbyIdentity };
