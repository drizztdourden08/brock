/* @layer core @kind types */
type LobbyIdentity = {
  publicKey: string;
  sign: (text: string) => Promise<string>;
};

type LobbyIdentityStore = {
  read: () => Promise<JsonWebKey | null>;
  write: (key: JsonWebKey) => Promise<void>;
};

export type { LobbyIdentity, LobbyIdentityStore };
