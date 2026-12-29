/* @layer renderer-shell @kind types */
import type { NativePlugin } from '@drizztdourden08/brock-core';

interface BrockLobbySocketPlugin extends NativePlugin {
  open: (request: { id: string; url: string }) => Promise<void>;
  send: (request: { id: string; data: string }) => Promise<void>;
  close: (request: { id: string }) => Promise<void>;
}

export type { BrockLobbySocketPlugin };
