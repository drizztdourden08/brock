/* @layer renderer-shell @kind types */
interface StreamerModeState {
  streamerMode: boolean;
  setStreamerMode: (on: boolean) => void;
}

interface StreamerMode {
  hidden: boolean;
  inputType: 'text' | 'password';
  masked: (value: string) => string;
}

interface SecretSources {
  seeds: readonly (string | null | undefined)[];
  servers: readonly (string | null | undefined)[];
  names: readonly (string | null | undefined)[];
}

export type { SecretSources, StreamerMode, StreamerModeState };
